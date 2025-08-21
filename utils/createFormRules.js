import * as yup from "yup";

const MAX_MEDIA_SIZE = 1024 * 1024 * 25; //25MB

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
  "avif",
  "webp",
  "png",
  "jpg",
  "jpeg", // Image formats
];
function isValidImageType(fileName) {
  return (
    fileName && validImageExtensions.indexOf(fileName.split(".").pop()) > -1
  );
}
// Create a localization object
const validationMessages = {
  en: {
    required: "This field is required",
    nameRequired: "Name is required",
    notOnlyWhitespace: "Name cannot be only whitespace",
    phoneRequired: "Phone number is required",
    phoneInvalid:
      "Phone number must be 11 digits and cannot contain spaces or special characters",
    emailInvalid: "Must be a valid email address",
    fileInvalid: "Not a valid type",
    fileSize: "Max allowed size is 10MB",
    onlyNumbers: "Can be only numbers",
  },
  bn: {
    required: "এই ঘরটি পূরণ করা আবশ্যক",
    nameRequired: "নাম আবশ্যক",
    notOnlyWhitespace: "নাম শুধুমাত্র ফাঁকা স্পেস হতে পারে না",
    phoneRequired: "ফোন নম্বর আবশ্যক",
    phoneInvalid:
      "ফোন নম্বর অবশ্যই ১১ ডিজিটের হতে হবে এবং ফাঁকা স্থান বা বিশেষ অক্ষর থাকতে পারবে না",
    emailInvalid: "বৈধ ইমেইল ঠিকানা হতে হবে",
    fileInvalid: "ফাইলের ধরন সঠিক নয়",
    fileSize: "সর্বোচ্চ অনুমোদিত আকার 10MB",
    onlyNumbers: "শুধুমাত্র সংখ্যা ব্যবহার করা যাবে",
  },
};

// Function to retrieve messages based on locale
function getValidationMessage(locale, key) {
  return validationMessages[locale][key];
}

export const createFormRules = (locale = "en") => {
  return {
    required: yup
      .string()
      .required(getValidationMessage(locale, "required"))
      .test(
        "notOnlyWhitespace",
        getValidationMessage(locale, "notOnlyWhitespace"),
        (val) => val.trim()?.length > 0,
      ),
    requiredMixed: yup
      .mixed()
      .required(getValidationMessage(locale, "required")),
    phoneRule: yup
      .string()
      .required(getValidationMessage(locale, "phoneRequired"))
      .test(
        "notOnlyWhitespace",
        getValidationMessage(locale, "notOnlyWhitespace"),
        (val) => val.trim()?.length > 0,
      )
      .matches(/^\d{11}$/, getValidationMessage(locale, "phoneInvalid")),

    nameRule: yup
      .string()
      .required(getValidationMessage(locale, "nameRequired"))
      .min(1, getValidationMessage(locale, "notOnlyWhitespace"))
      .test(
        "notOnlyWhitespace",
        getValidationMessage(locale, "notOnlyWhitespace"),
        (val) => val.trim()?.length > 0,
      ),

    emailRule: yup
      .string()
      .nullable()
      .test(
        "is-valid-email-optional",
        getValidationMessage(locale, "emailInvalid"),
        (value) => {
          const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!value) return true; // Allow null or empty string
          return regex.test(value);
        },
      ),

    emailRequiredRule: yup
      .string()
      .required(getValidationMessage(locale, "required"))
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        getValidationMessage(locale, "emailInvalid"),
      ),

    mediaRule: yup
      .mixed()
      .nullable()
      .test(
        "is-valid-type",
        getValidationMessage(locale, "fileInvalid"),
        (value) => {
          if (!value) return true; // Allow null or empty string
          return isValidMediaType(value.name.toLowerCase());
        },
      )
      .test(
        "is-valid-size",
        getValidationMessage(locale, "fileSize"),
        (value) => !value || value.size <= MAX_MEDIA_SIZE, // Allow null or empty string
      ),

    imageRule: yup
      .mixed()
      .nullable()
      .test(
        "is-valid-type",
        getValidationMessage(locale, "fileInvalid"),
        (value) => {
          if (!value) return true; // Allow null or empty string
          return isValidImageType(value.name.toLowerCase());
        },
      )
      .test(
        "is-valid-size",
        getValidationMessage(locale, "fileSize"),
        (value) => !value || value.size <= MAX_MEDIA_SIZE, // Allow null or empty string
      ),

    onlyNumbers: yup
      .string()
      .nullable()
      .typeError(getValidationMessage(locale, "onlyNumbers"))
      .test(
        "is-only-number",
        getValidationMessage(locale, "onlyNumbers"),
        (value) => {
          if (!value) return true;
          const regex = /^[0-9]*$/;
          return regex.test(value);
        },
      ),
    idRule: yup.object().shape({
      id: yup.number().required(getValidationMessage(locale, "required")),
    }),
  };
};
