import { forwardRef } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import { BaseDlg } from "../../shared/components/dialogue/BaseDlg";
import styles from "./FlagDlg.module.css";
import { useCreateOrgFlag, useUpdateOrgFlag } from "../../queries/flagQueries";

const flagSchema = yup.object({
  key: yup
    .string()
    .min(2, "Key must be at least 2 characters")
    .required("Flag key is required"),
  enabled: yup.boolean().required("Status is required"),
});

const initValues = {
  _id: "",
  key: "",
  enabled: true,
};

export const FlagDlg = forwardRef(
  ({ savedValues, onClose = () => {} }, ref) => {
    console.log("FlagDlg savedValues:", savedValues);
    const { mutateAsync: createOrgFlag } = useCreateOrgFlag();
    const { mutateAsync: updateOrgFlag } = useUpdateOrgFlag();

    const close = () => {
      ref.current?.close();
      onClose();
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
      try {
        console.log("Form values:", values);
        // return;
        if (isEditMode) {
          await updateOrgFlag({ id: savedValues._id, payload: values });
          toast.success("Feature flag updated!");
        } else {
          await createOrgFlag(values);
          toast.success("Feature flag created!");
        }
        resetForm();
        close();
      } catch (err) {
        toast.error(err.message);
      } finally {
        setSubmitting(false);
      }
    };

    const formInitialValues = savedValues || initValues;

    const isEditMode = Boolean(savedValues);

    return (
      <Formik
        enableReinitialize
        initialValues={formInitialValues}
        validationSchema={flagSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          isSubmitting,
          handleChange,
          handleBlur,
          resetForm,
          setFieldValue,
        }) => (
          <BaseDlg
            ref={ref}
            header={isEditMode ? "Edit Flag" : "Create Flag"}
            footer={
              <>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    resetForm();
                    close();
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="create-org-form"
                  className="btn btn--primary"
                  disabled={isSubmitting}
                >
                  {isEditMode
                    ? isSubmitting
                      ? "Updating..."
                      : "Update"
                    : isSubmitting
                      ? "Creating..."
                      : "Create"}
                </button>
              </>
            }
            onClose={onClose}
          >
            <Form id="create-org-form">
              {/* Flag Key */}
              <div className={styles.formGroup}>
                <label htmlFor="key">Flag Key</label>
                <input
                  id="key"
                  name="key"
                  type="text"
                  className="input"
                  placeholder="e.g. Acme Corp"
                  value={values.key}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  data-error={Boolean(touched.key && errors.key)}
                />
                <ErrorMessage name="key" component="div" className="errorMsg" />
              </div>

              {/* Status */}
              <div className={styles.formGroup}>
                <label>Status</label>
                <div className={styles.radioGroup}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      value={true}
                      name="enabled"
                      checked={values.enabled === true}
                      onChange={(e) => setFieldValue("enabled", true)}
                    />
                    Enabled
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      value={false}
                      name="enabled"
                      checked={values.enabled === false}
                      onChange={(e) => setFieldValue("enabled", false)}
                    />
                    Disabled
                  </label>
                </div>
                <ErrorMessage
                  name="enabled"
                  component="div"
                  className="errorMsg"
                />
              </div>
            </Form>
          </BaseDlg>
        )}
      </Formik>
    );
  },
);
