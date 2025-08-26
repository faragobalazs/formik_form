import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const SignupForm = () => {
  return (
    <Formik
      // Formik Initial Values
      initialValues={{ firstName: "", lastName: "", email: "" }}
      // Yup validation
      validationSchema={Yup.object({
        firstName: Yup.string()
          .max(15, "Must be 15 characters or less")
          .required("First name is required"),
        lastName: Yup.string()
          .max(20, "Must be 20 characters or less")
          .required("Last name is required"),
        email: Yup.string()
          .email("Invalid email address")
          .required("Email is required"),
      })}
      // Formik Action after Submit
      onSubmit={async (values, { setSubmitting, resetForm }) => {
        try {
          const response = await fetch("http://localhost:5001/api/signup", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Something went wrong");
          }

          alert("Signup successful! " + JSON.stringify(data.user, null, 2));
          resetForm();
        } catch (error) {
          alert("Error: " + error.message);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <Form>
        <label htmlFor="firstName">First Name</label>
        <Field name="firstName" type="text" />
        <ErrorMessage name="firstName" component="div" className="error" />

        <label htmlFor="lastName">Last Name</label>
        <Field name="lastName" type="text" />
        <ErrorMessage name="lastName" component="div" className="error" />

        <label htmlFor="email">Email Address</label>
        <Field name="email" type="email" />
        <ErrorMessage name="email" component="div" className="error" />

        <button type="submit">Submit</button>
      </Form>
    </Formik>
  );
};

export default SignupForm;
