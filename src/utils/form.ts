export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  budget: string;
  message: string;
  website: string;
}

export const initialContactForm: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  inquiryType: "Full-time opportunity",
  budget: "Not applicable",
  message: "",
  website: "",
};

export function validateContactForm(values: ContactFormValues) {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email.";
  if (values.message.trim().length < 20) errors.message = "Please include a little more detail.";
  if (values.website) errors.website = "Spam check failed.";
  return errors;
}
