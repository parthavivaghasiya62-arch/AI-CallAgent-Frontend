import React, { useState } from "react";
import { Col, Row, Card, CardBody, Container, Button, Form, FormGroup, Label, Table, Badge, Spinner } from "reactstrap";
import Select from "react-select";
import { Formik, Field, ErrorMessage, Form as FormikForm } from "formik";
import * as Yup from "yup";
import { useSearchNumberMutation, useBuyNumberMutation } from "redux/number/api"; // Your mutation for searching numbers
import { NUMBER_TYPES, STATES, AREA_CODES } from "config";
import Breadcrumbs from "../../../components/Common/Breadcrumb";
import { Helmet } from "react-helmet";
import { showError, showToaster } from "helpers";

const BreadcrumbDetails = {
    breadcrumbItem: {
        label: 'Search',
        link: 'number/search'
    },
    paths: [
        {
            label: 'Number',
            link: 'number/search'
        }
    ]
};

const getRandomColor = () => {
    const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
    return colors[Math.floor(Math.random() * colors.length)];
};


const NumberSearch = () => {
    const [areaCodeOptions, setAreaCodeOptions] = useState([]);
    const [buyingNumber, setBuyingNumber] = useState(null);
    const [stateOptions, setStateOptions] = useState(STATES.map((state) => ({
        label: state.name,
        value: state.abbr,
    })));
    const [numberResults, setNumberResults] = useState([]);
    const [searchNumbers, { isLoading }] = useSearchNumberMutation();
    const [buyNumber, { isLoading: isBuying }] = useBuyNumberMutation();

    const initialValues = {
        numberType: "",
        state: "",
        areaCode: "",
        limit: 10,
    };

    const validationSchema = Yup.object().shape({
        numberType: Yup.string().required("Number Type is required"),
        state: Yup.string().when("numberType", {
            is: "local",
            then: Yup.string().required("State is required"),
        }),
        areaCode: Yup.string().when("numberType", {
            is: "local",
            then: Yup.string().required("Area Code is required when Number Type is Local"),
        }),
        limit: Yup.number().required("Limit is required"),
    });

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            values.limit = Number(values.limit);
            delete values.state;
            const response = await searchNumbers(values).unwrap();
            setNumberResults(response.data || []);
            setSubmitting(false);
        } catch (error) {
            console.error("Error searching numbers:", error);
            setSubmitting(false);
            showError(error)
        }
    };

    const handleStateChange = (selectedState, setFieldValue) => {

        if (selectedState) {
            const areaCodeList = AREA_CODES[selectedState.value] || [];
            const options = areaCodeList.map((code) => ({
                label: code,
                value: code,
            }));
            setAreaCodeOptions(options);
            setFieldValue("state", selectedState.value);
            setFieldValue("areaCode", ""); // Reset area code when state changes
        }
    };

    const handleBuyClick = async (phoneNumber) => {
        try {
            setBuyingNumber(phoneNumber);
            const result = await buyNumber({ number: phoneNumber }).unwrap();
            setBuyingNumber(null);
            showToaster("success", result.message, "Success")
        } catch (error) {
            console.error("Error buying number:", error);
            setBuyingNumber(null); // Reset even if there is an error
            showError(error);
        }
    };

    return (
        <React.Fragment>
            <Helmet>
                <title>Search Numbers | AI Dialer</title>
            </Helmet>

            <div className="page-content">
                <Container fluid>
                    <Breadcrumbs breadcrumbDetails={BreadcrumbDetails} />
                    <Row>
                        <Col xs="12" md="12">
                            <Card>
                                <CardBody>
                                    <Formik
                                        initialValues={initialValues}
                                        validationSchema={validationSchema}
                                        onSubmit={onSubmit}
                                    >
                                        {({ values, setFieldValue, handleSubmit, isSubmitting }) => (
                                            <FormikForm>
                                                <Row>
                                                    {/* Number Type */}
                                                    <Col xs="12" md="2">
                                                        <FormGroup>
                                                            <Label for="numberType">Number Type</Label>
                                                            <Select
                                                                name="numberType"
                                                                options={NUMBER_TYPES}
                                                                value={NUMBER_TYPES.find((nt) => nt.value === values.numberType)}
                                                                onChange={(selectedOption) => {
                                                                    setFieldValue("numberType", selectedOption.value);
                                                                    if (selectedOption.value !== "local") {
                                                                        setFieldValue("state", "");
                                                                        setFieldValue("areaCode", "");
                                                                        setAreaCodeOptions([]); // Clear area codes if not local
                                                                    }
                                                                }}
                                                            />
                                                            <ErrorMessage name="numberType" component="div" className="text-danger" />
                                                        </FormGroup>
                                                    </Col>

                                                    {/* State */}
                                                    {values.numberType === "local" && (
                                                        <Col xs="12" md="2">
                                                            <FormGroup>
                                                                <Label for="state">State</Label>
                                                                <Select
                                                                    className="select2-selection"
                                                                    name="state"
                                                                    options={stateOptions}
                                                                    value={stateOptions.find((s) => s.value === values.state) || null}
                                                                    onChange={(selectedOption) => handleStateChange(selectedOption, setFieldValue)}
                                                                />
                                                                <ErrorMessage name="state" component="div" className="text-danger" />
                                                            </FormGroup>
                                                        </Col>
                                                    )}

                                                    {/* Area Code */}
                                                    {values.numberType === "local" && (
                                                        <Col xs="12" md="2">
                                                            <FormGroup>
                                                                <Label for="areaCode">Area Code</Label>
                                                                <Select
                                                                    name="areaCode"
                                                                    options={areaCodeOptions}
                                                                    value={areaCodeOptions.find((code) => code.value === values.areaCode) || null}
                                                                    onChange={(selectedOption) => setFieldValue("areaCode", selectedOption.value)}
                                                                />
                                                                <ErrorMessage name="areaCode" component="div" className="text-danger" />
                                                            </FormGroup>
                                                        </Col>
                                                    )}

                                                    {/* Limit */}
                                                    <Col xs="12" md="2">
                                                        <FormGroup>
                                                            <Label for="limit">Limit</Label>
                                                            <Field as="select" name="limit" className="form-control">
                                                                <option value="10">10</option>
                                                                <option value="20">20</option>
                                                                <option value="30">30</option>
                                                                <option value="40">40</option>
                                                                <option value="50">50</option>
                                                            </Field>
                                                            <ErrorMessage name="limit" component="div" className="text-danger" />
                                                        </FormGroup>
                                                    </Col>

                                                    {/* Search Button */}
                                                    <Col xs="12" md="1">
                                                        <FormGroup>
                                                            <Button type="submit" color="primary" disabled={isSubmitting || isLoading} className="mt-4 w-100">
                                                                {isLoading || isSubmitting ? "Searching..." : "Search"}
                                                            </Button>
                                                        </FormGroup>
                                                    </Col>

                                                    {/* Reset Button */}
                                                    <Col xs="12" md="1">
                                                        <FormGroup>
                                                            <Button type="reset" color="secondary" disabled={isSubmitting || isLoading} className="mt-4 w-100">
                                                                Reset
                                                            </Button>
                                                        </FormGroup>
                                                    </Col>
                                                </Row>
                                            </FormikForm>
                                        )}
                                    </Formik>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>

                    <Row>
                        <Col xs="12" md="12">
                            <Card>
                                <CardBody>
                                    {numberResults.length > 0 ? (
                                        <Table responsive bordered>
                                            <thead>
                                                <tr>
                                                    <th>Number</th>
                                                    <th>Type</th>
                                                    <th>Price (Upfront / Monthly)</th>
                                                    <th>Features</th>
                                                    <th>Reservable</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {numberResults.map((numberData, index) => (
                                                    <tr key={index}>
                                                        <td>{numberData.phone_number}</td>
                                                        <td>{numberData.phone_number_type}</td>
                                                        <td>
                                                            ${numberData.cost_information.upfront_cost} / ${numberData.cost_information.monthly_cost}
                                                        </td>
                                                        <td>
                                                            {numberData.features.map((feature, featureIndex) => (
                                                                <Badge key={featureIndex} color={getRandomColor()} className="mx-2 p-2">
                                                                    {feature.name}
                                                                </Badge>
                                                            ))}
                                                        </td>
                                                        <td>{numberData.reservable ? 'Yes' : 'No'}</td>
                                                        <td>
                                                            <Button
                                                                color="primary"
                                                                onClick={() => handleBuyClick(numberData.phone_number)}
                                                                disabled={isBuying} // Disable other buttons while buying
                                                            >
                                                                {isBuying && buyingNumber === numberData.phone_number ? (
                                                                    <> <Spinner size="sm" /> Buying </>
                                                                ) : (
                                                                    "Buy"
                                                                )}
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    ) : (
                                        <p>No Numbers Found.</p>
                                    )}
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
};

export default NumberSearch;
