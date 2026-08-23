import mongoose from "mongoose";

const SYSTEM_PROFILE_PATHS = new Set([
  "_id",
  "__v",
  "clerkId",
  "password",
  "authMethods",
  "name",
  "email",
  "emailVerified",
  "imageUrl",
  "role",
  "isBanned",
  "profilePic",
  "profilePicPublicId",
  "bannerImage",
  "bannerImagePublicId",
  "createdAt",
  "updatedAt",
]);

const humanize = (value) => value
  .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
  .replace(/[_-]+/g, " ")
  .replace(/^./, (letter) => letter.toUpperCase());

const inputTypeFor = (path, schemaType) => {
  if (schemaType.enumValues?.length) return "select";
  if (/phone|mobile/i.test(path)) return "tel";
  if (/date|birth/i.test(path)) return "date";
  if (schemaType.instance === "Number") return "number";
  if (schemaType.instance === "Boolean") return "checkbox";
  if (schemaType.instance === "Date") return "date";
  return schemaType.options.formType || "text";
};

const isEmpty = (value) => (
  value === undefined ||
  value === null ||
  (typeof value === "string" && value.trim() === "")
);

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
      trim: true,
    },

    authMethods: [
      {
        type: String,
        enum: ["traditional", "clerk"],
      },
    ],
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      profileRequired: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isBanned: {
      type: Boolean,
      default: false,
    },
    profilePic: {
      type: String,
      default: "",
    },
    profilePicPublicId: {
      type: String,
      default: "",
    },
    bannerImage: {
      type: String,
      default: "",
    },

    bannerImagePublicId: {
      type: String,
      default: "",
    },
  },
  { timestamps: true },
);

export const getProfileFieldDefinitions = () => {
  const fields = [];

  userSchema.eachPath((path, schemaType) => {
    if (SYSTEM_PROFILE_PATHS.has(path) || path.startsWith("_")) return;

    const required = Boolean(
      schemaType.options.profileRequired ||
      schemaType.options.required ||
      schemaType.isRequired
    );

    if (!required) return;

    fields.push({
      name: path,
      label: schemaType.options.label || humanize(path),
      type: inputTypeFor(path, schemaType),
      required: true,
      options: schemaType.enumValues || [],
    });
  });

  return fields;
};

export const getProfileStatus = (user) => {
  const profileFields = getProfileFieldDefinitions().map((field) => ({
    ...field,
    value: user.get(field.name) ?? "",
  }));

  const missingProfileFields = profileFields
    .filter((field) => isEmpty(field.value))
    .map((field) => field.name);

  return {
    profileComplete: missingProfileFields.length === 0,
    missingProfileFields,
    profileFields,
  };
};

const User = mongoose.model("User", userSchema);
export default User;
