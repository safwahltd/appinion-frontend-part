import * as yup from "yup";

const MAX_MEDIA_SIZE = 1024 * 1000 * 5; //10MB

const validMediaExtensions = [
  "png",
  "jpg",
  "jpeg", // Image formats
  "pdf", // PDF format
];

function isValidMediaType(fileName) {
  return (
    fileName && validMediaExtensions.indexOf(fileName.split(".").pop()) > -1
  );
}

const validImageExtensions = [
  "png",
  "jpg",
  "jpeg", // Image formats
];
function isValidImageType(fileName) {
  return (
    fileName && validImageExtensions.indexOf(fileName.split(".").pop()) > -1
  );
}

export const required = yup
  .string()
  .required("This field is required")
  .test(
    "notOnlyWhitespace",
    "Name cannot be only whitespace",
    (val) => val.trim()?.length > 0,
  );

export const phoneRule = yup
  .string()
  .required("Phone number is required")
  .test(
    "notOnlyWhitespace",
    "Phone number cannot be only whitespace",
    (val) => val.trim()?.length > 0,
  )
  .matches(
    /^\d{11}$/,
    "Phone number must be 11 digits and cannot contain spaces or special characters",
  );

export const nameRule = yup
  .string()
  .required("Name is required")
  .min(1, "Name cannot be an empty string")
  .test(
    "notOnlyWhitespace",
    "Name cannot be only whitespace",
    (val) => val.trim()?.length > 0,
  );

export const emailRule = yup
  .string()
  .nullable()
  .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Must be a valid email address",
  );

export const emailRequiredRule = yup
  .string()
  .required("Email is required")
  .matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Must be a valid email address",
  );

export const mediaRule = yup
  .mixed()
  .nullable()
  .test("is-valid-type", "Not a valid type", (value) => {
    if (!value) return true; // Allow null or empty string
    return isValidMediaType(value.name.toLowerCase());
  })
  .test(
    "is-valid-size",
    "Max allowed size is 10MB",
    (value) => !value || value.size <= MAX_MEDIA_SIZE, // Allow null or empty string
  );

export const imageRule = yup
  .mixed()
  .nullable()
  .test("is-valid-type", "Not a valid type", (value) => {
    if (!value) return true; // Allow null or empty string
    return isValidImageType(value.name.toLowerCase());
  })
  .test(
    "is-valid-size",
    "Max allowed size is 10MB",
    (value) => !value || value.size <= MAX_MEDIA_SIZE, // Allow null or empty string
  );

export const onlyNumbers = yup
  .string()
  .typeError("Can be only numbers")
  .test("is-only-number", "Can be only numbers", (value) => {
    if (value === null || value === undefined || value === "") return true;
    const regex = /^[0-9]*$/;
    return regex.test(value);
  });
