import React, { useEffect, useState } from "react";
import {
  Button,
  Col,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Label,
  Spinner,
  Form,
  FormFeedback,
  Input,
} from "reactstrap";
import classnames from "classnames";
import * as Yup from "yup";
import { useFormik } from "formik";
import Select from "react-select";
import { useGetCompanyMutation, useSaveCompanyMutation } from "redux/company/api";
import { showError, showToaster } from "helpers";
import ct from "countries-and-timezones"; // Importing countries-and-timezones

function CompanyDetailsModal({ openModal, setOpenModal, companyId, setLoadList }) {
  const [activeTab, setActiveTab] = useState("1");
  const [companyDetails, setCompanyDetails] = useState(null);

  const [getCompany] = useGetCompanyMutation();
  const [saveCompany, { isLoading: isSaving }] = useSaveCompanyMutation();

  const [timezoneOptions, setTimezoneOptions] = useState([]); // To store timezone options

  // Fetch company details when modal opens
  useEffect(() => {
    async function fetchCompanyDetails() {
      try {
        const result = await getCompany({ companyId: companyId }).unwrap();
        setCompanyDetails(result.data);
      } catch (error) {
        showError(error);
      }
    }

    if (companyId && openModal) {
      fetchCompanyDetails();
    }
  }, [companyId, openModal, getCompany]);

  // Fetch USA timezones
  useEffect(() => {
    const usaTimezones = Object.values(ct.getCountry("US").timezones); // Get USA timezones
    const options = usaTimezones.map((tz) => ({
      label: tz, // Use timezone as label
      value: tz, // Use timezone as value
    }));
    setTimezoneOptions(options);
  }, []);

  const toggleTab = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  const closeModal = () => {
    setOpenModal(false);
    setCompanyDetails(null);
  };

  const telnyxValidation = useFormik({
    enableReinitialize: true,
    initialValues: {
      billingGroupId: companyDetails?.telnyx?.billingGroupId || "",
      connectionId: companyDetails?.telnyx?.connectionId || "",
      messageProfileId: companyDetails?.telnyx?.messageProfileId || "",
    },
    validationSchema: Yup.object({
      billingGroupId: Yup.string().required("Billing Group ID is required"),
      connectionId: Yup.string().required("Connection ID is required"),
      messageProfileId: Yup.string().required("Message Profile ID is required"),
    }),
    onSubmit: async values => {
      const updatedData = { companyId: companyId, telnyx: values }
      try {
        const result = await saveCompany(updatedData).unwrap()
        setLoadList(state => !state)
        showToaster("success", result.message, "Success")
        closeModal()
      } catch (error) {
        showError(error)
      }
    },
  })

  // Timezone form validation
  const timezoneValidation = useFormik({
    enableReinitialize: true,
    initialValues: {
      timezone: companyDetails?.timezone || "", // Preload existing timezone if available
    },
    validationSchema: Yup.object({
      timezone: Yup.string().required("Timezone is required"),
    }),
    onSubmit: async (values) => {
      const updatedData = { companyId: companyId, timezone: values.timezone }; // Prepare data for saving
      try {
        const result = await saveCompany(updatedData).unwrap();
        setLoadList((state) => !state);
        showToaster("success", result.message, "Success");
        closeModal();
      } catch (error) {
        showError(error);
      }
    },
  });

  // Custom styles for Select component
  const customSelectStyles = {
    menu: (provided) => ({
      ...provided,
      zIndex: 9999, // Ensure it appears above the modal
      maxHeight: 500, // Set a max height for the dropdown menu
    }),
    menuPortal: (provided) => ({ ...provided, zIndex: 9999 }),
  };

  return (
    <Modal isOpen={openModal} toggle={closeModal} size="lg" centered>
      <ModalHeader toggle={closeModal} tag="h4">
        Company Details: {companyDetails?.name || ""}
      </ModalHeader>
      <ModalBody>
        <Nav tabs className="nav-tabs-custom">
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === "1" })}
              onClick={() => toggleTab("1")}
            >
              Basic Details
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === "2" })}
              onClick={() => toggleTab("2")}
            >
              Telnyx Configuration
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink
              className={classnames({ active: activeTab === "3" })}
              onClick={() => toggleTab("3")}
            >
              Timezone Configuration
            </NavLink>
          </NavItem>
        </Nav>

        <TabContent activeTab={activeTab} className="pt-4">
          {/* Basic Details Tab */}
          <TabPane tabId="1">
            {companyDetails && (
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <Label>Name</Label>
                    <p>{companyDetails.name}</p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <Label>Established At</Label>
                    <p>{new Date(companyDetails.createdAt).toLocaleDateString()}</p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <Label>Status</Label>
                    <p>{companyDetails.isActive ? "Active" : "Inactive"}</p>
                  </div>
                </Col>
              </Row>
            )}
          </TabPane>

          {/* Telnyx Configuration Tab */}
          <TabPane tabId="2">
          <Form onSubmit={telnyxValidation.handleSubmit}>
            <Row>
              <Col md={6}>
                <div className="mb-3">
                  <Label>Billing Group ID</Label>
                  <Input
                    name="billingGroupId"
                    type="text"
                    onChange={telnyxValidation.handleChange}
                    onBlur={telnyxValidation.handleBlur}
                    value={telnyxValidation.values.billingGroupId || ""}
                    invalid={!!telnyxValidation.errors.billingGroupId}
                  />
                  {telnyxValidation.errors.billingGroupId && (
                    <FormFeedback>{telnyxValidation.errors.billingGroupId}</FormFeedback>
                  )}
                </div>
              </Col>
              <Col md={6}>
                <div className="mb-3">
                  <Label>Connection ID</Label>
                  <Input
                    name="connectionId"
                    type="text"
                    onChange={telnyxValidation.handleChange}
                    onBlur={telnyxValidation.handleBlur}
                    value={telnyxValidation.values.connectionId || ""}
                    invalid={!!telnyxValidation.errors.connectionId}
                  />
                  {telnyxValidation.errors.connectionId && (
                    <FormFeedback>{telnyxValidation.errors.connectionId}</FormFeedback>
                  )}
                </div>
              </Col>
              <Col md={6}>
                <div className="mb-3">
                  <Label>Message Profile ID</Label>
                  <Input
                    name="messageProfileId"
                    type="text"
                    onChange={telnyxValidation.handleChange}
                    onBlur={telnyxValidation.handleBlur}
                    value={telnyxValidation.values.messageProfileId || ""}
                    invalid={!!telnyxValidation.errors.messageProfileId}
                  />
                  {telnyxValidation.errors.messageProfileId && (
                    <FormFeedback>{telnyxValidation.errors.messageProfileId}</FormFeedback>
                  )}
                </div>
              </Col>
            </Row>
            <div className="text-end">
              <Button type="submit" color="primary" disabled={isSaving}>
                {isSaving ? (
                  <>
                    Saving... <Spinner size="sm" />
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </Form>
        </TabPane>

          {/* Timezone Configuration Tab */}
          <TabPane tabId="3">
            <Form onSubmit={timezoneValidation.handleSubmit}>
              <Row>
                <Col md={12}>
                  <div className="mb-3">
                    <Label>Select Timezone</Label>
                    <Select
                      name="timezone"
                      options={timezoneOptions} // Use the list of USA timezones
                      value={timezoneOptions.find((option) => option.value === timezoneValidation.values.timezone)}
                      onChange={(selectedOption) => timezoneValidation.setFieldValue("timezone", selectedOption.value)}
                      onBlur={timezoneValidation.handleBlur}
                      isInvalid={!!timezoneValidation.errors.timezone}
                      styles={customSelectStyles}
                      menuPortalTarget={document.body} // Renders dropdown in a portal to avoid clipping
                      menuPosition="fixed" // Fixes dropdown position relative to viewport
                      menuShouldScrollIntoView={false} // Prevents scrolling issues
                    />
                    {timezoneValidation.errors.timezone && (
                      <FormFeedback className="d-block">{timezoneValidation.errors.timezone}</FormFeedback>
                    )}
                  </div>
                </Col>
              </Row>
              <div className="text-end">
                <Button type="submit" color="primary" disabled={isSaving}>
                  {isSaving ? (
                    <>
                      Saving... <Spinner size="sm" />
                    </>
                  ) : (
                    "Save"
                  )}
                </Button>
              </div>
            </Form>
          </TabPane>
        </TabContent>
      </ModalBody>
    </Modal>
  );
}

export default CompanyDetailsModal;
