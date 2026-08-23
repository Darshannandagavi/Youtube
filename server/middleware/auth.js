import { clerkClient, getAuth } from "@clerk/express";

import User from "../models/User.js";

const getPrimaryEmail = (clerkUser) => {
  const primary = clerkUser.emailAddresses.find(
    (email) => email.id === clerkUser.primaryEmailAddressId
  );
  return (primary || clerkUser.emailAddresses[0])?.emailAddress?.toLowerCase();
};

const findOrCreateClerkUser = async (clerkId) => {
  const clerkUser = await clerkClient.users.getUser(clerkId);
  const email = getPrimaryEmail(clerkUser);

  if (!email) {
    throw new Error("The Clerk account did not provide an email address.");
  }

  const name = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ")
    .trim() || clerkUser.username || email.split("@")[0];

  const identity = {
    clerkId,
    name,
    email,
    emailVerified: true,
    imageUrl: clerkUser.imageUrl || "",
  };

  const existingByEmail = await User.findOne({ email });
  if (existingByEmail) {
    return User.findByIdAndUpdate(
      existingByEmail._id,
      {
        $set: identity,
        $addToSet: { authMethods: "clerk" },
      },
      { new: true, runValidators: false }
    );
  }

  return User.findOneAndUpdate(
    { clerkId },
    {
      $setOnInsert: identity,
      $addToSet: { authMethods: "clerk" },
    },
    {
      upsert: true,
      new: true,
      runValidators: false,
      setDefaultsOnInsert: true,
    }
  );
};

const auth = async (req, res, next) => {
  try {
    let user = null;

    const clerkAuth = getAuth(req);
    if (clerkAuth.isAuthenticated && clerkAuth.userId) {
      user = await User.findOne({ clerkId: clerkAuth.userId });
      if (!user) user = await findOrCreateClerkUser(clerkAuth.userId);
    }

    

    if (!user) {
      return res.status(401).json({ message: "Not authorized. Please sign in." });
    }

    if (user.isBanned) {
      return res.status(403).json({ message: "Your account has been banned." });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("Authentication error:", err);
    return res.status(500).json({
      message: err.message || "Authentication failed.",
    });
  }
};

export default auth;
