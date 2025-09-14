import React, { useEffect, useState } from "react";
import {
    Col,
    Row,
    Card,
    CardBody,
    Container,
    Button,
    Label,
    Input,
    FormGroup,
    Spinner,
} from "reactstrap";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useGetAllAgentMutation } from "redux/user/api"; // Adjust the import based on your API
import { useAvailableNumbersMutation } from "redux/number/api";
import { useCreateCampaignMutation } from "redux/campaign/api"; // Import create campaign mutation
import Breadcrumbs from "components/Common/Breadcrumb";
import { showError, showToaster } from "helpers";
import { useNavigate } from "react-router-dom";

const CreateCampaign = () => {
    const [getAllAgents] = useGetAllAgentMutation();
    const navigate = useNavigate();
    const [getAvailableNumbers] = useAvailableNumbersMutation();
    const [createCampaign, { isLoading }] = useCreateCampaignMutation(); // Create campaign mutation with loading state

    const [numbers, setNumbers] = useState([]);
    const [agents, setAgents] = useState([]);
    const [selectedType, setSelectedType] = useState("inbound"); // Default to "inbound"

    // Fetch agents on component mount
    useEffect(() => {
        (async () => {
            let list = [];
            const response = await getAllAgents();
            if (response?.data?.type === "success") {
                list = response.data.data.map((agent) => ({
                    label: `${agent.firstName} ${agent.lastName}`,
                    value: agent._id,
                }));
                setAgents(list);
            }
        })();
    }, [getAllAgents]);

    // Fetch numbers based on selected campaign type
    const fetchNumbers = async (type) => {
        let list = [];
        const response = await getAvailableNumbers({ type }); // Pass the selected type to the API
        if (response?.data?.type === "success") {
            list = response.data.data.map((number) => ({
                label: number.number,
                value: number._id,
            }));
            setNumbers(list);
        }
    };

    // Fetch numbers when component mounts and when selectedType changes
    useEffect(() => {
        fetchNumbers(selectedType);
    }, [selectedType, getAvailableNumbers]);

    // Form validation using Formik and Yup
    const formik = useFormik({
        initialValues: {
            name: "",
            type: selectedType, // Initialize formik with the default type
            agents: [],
            numbers: [],
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            type: Yup.string().required("Type is required"),
            agents: Yup.array().min(1, "At least one agent must be selected"),
            numbers: Yup.array().min(1, "At least one number must be selected"),
        }),
        onSubmit: async (values) => {
            const formData = {
                ...values,
                agents: values.agents.map((agent) => agent.value),
                numbers: values.numbers.map((number) => number.value),
            };

            try {
                const result = await createCampaign(formData);
                if (result.data) {
                    showToaster("success", result?.data?.message, "Success");
                    navigate("/campaigns", { replace: true });
                    return;
                };
                showError(result.error)
            } catch (error) {
                showError(error)
            }
        },
    });

    // Handle campaign type change
    const handleTypeChange = (event) => {
        const newType = event.target.value;
        formik.setFieldValue("type", newType);
        setSelectedType(newType); // Update the selected type
    };

    return (
        <React.Fragment>
            <div className="page-content">
                <Container fluid>
                    <Breadcrumbs breadcrumbDetails={{
                        breadcrumbItem: { label: 'Create', link: 'campaigns/create' },
                        paths: [{ label: 'Campaigns', link: 'campaigns' }]
                    }} />

                    <Row className="justify-content-center">
                        <Col xs="10">
                            <Card>
                                <CardBody>
                                    {/* Disable form while loading */}
                                    <form onSubmit={formik.handleSubmit} disabled={isLoading}>
                                        <Row className="justify-content-center">
                                            <Col md="6">
                                                <FormGroup>
                                                    <Label>Campaign Name</Label>
                                                    <Input
                                                        type="text"
                                                        name="name"
                                                        value={formik.values.name}
                                                        onChange={formik.handleChange}
                                                        onBlur={formik.handleBlur}
                                                        placeholder="Enter Campaign Name"
                                                        disabled={isLoading} // Disable input if loading
                                                    />
                                                    {formik.touched.name && formik.errors.name ? (
                                                        <div className="text-danger">{formik.errors.name}</div>
                                                    ) : null}
                                                </FormGroup>
                                            </Col>

                                            <Col>
                                                <FormGroup>
                                                    <Label>Campaign Type</Label>
                                                    <Row>
                                                        <Col md="4">
                                                            <div className="mb-3">
                                                                <Label className="card-radio-label mb-2">
                                                                    <Input
                                                                        type="radio"
                                                                        name="type"
                                                                        className="card-radio-input"
                                                                        value="inbound"
                                                                        checked={formik.values.type === 'inbound'}
                                                                        onChange={handleTypeChange} // Update campaign type
                                                                        onBlur={formik.handleBlur}
                                                                        disabled={isLoading} // Disable if loading
                                                                    />
                                                                    <div className="card-radio">
                                                                        <i className="fas fa-plane-arrival font-size-24 text-primary align-middle me-3" />
                                                                        <span>Inbound</span>
                                                                    </div>
                                                                </Label>
                                                            </div>
                                                        </Col>
                                                        <Col md="4" >
                                                            <div className="mb-3">
                                                                <Label className="card-radio-label mb-3">
                                                                    <Input
                                                                        type="radio"
                                                                        name="type"
                                                                        className="card-radio-input"
                                                                        value="outbound"
                                                                        checked={formik.values.type === 'outbound'}
                                                                        onChange={handleTypeChange} // Update campaign type
                                                                        onBlur={formik.handleBlur}
                                                                        disabled={isLoading} // Disable if loading
                                                                    />
                                                                    <div className="card-radio">
                                                                        <i className="fas fa-plane-departure font-size-24 text-success align-middle me-3" />
                                                                        <span>Outbound</span>
                                                                    </div>
                                                                </Label>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                    {formik.touched.type && formik.errors.type ? (
                                                        <div className="text-danger">{formik.errors.type}</div>
                                                    ) : null}
                                                </FormGroup>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col md="6">
                                                <FormGroup>
                                                    <Label>Select Number(s)</Label>
                                                    <Select
                                                        isMulti
                                                        options={numbers} // Load numbers dynamically
                                                        value={formik.values.numbers}
                                                        onChange={(selected) =>
                                                            formik.setFieldValue("numbers", selected)
                                                        }
                                                        placeholder="Select Number(s)"
                                                        isDisabled={isLoading} // Disable if loading
                                                    />
                                                    {formik.touched.numbers && formik.errors.numbers ? (
                                                        <div className="text-danger">{formik.errors.numbers}</div>
                                                    ) : null}
                                                </FormGroup>
                                            </Col>

                                            <Col md="6">
                                                <FormGroup>
                                                    <Label>Voice Agents</Label>
                                                    <Select
                                                        isMulti
                                                        options={agents} // Load agents dynamically
                                                        value={formik.values.agents}
                                                        onChange={(selected) =>
                                                            formik.setFieldValue("agents", selected)
                                                        }
                                                        placeholder="Select Agents"
                                                        isDisabled={isLoading} // Disable if loading
                                                    />
                                                    {formik.touched.agents && formik.errors.agents ? (
                                                        <div className="text-danger">{formik.errors.agents}</div>
                                                    ) : null}
                                                </FormGroup>
                                            </Col>
                                        </Row>

                                        <Row>
                                            <div className="text-end mt-3">
                                                <Button type="submit" color="primary" disabled={isLoading}>
                                                    {isLoading ? <Spinner size="sm" /> : 'Create Campaign'}
                                                </Button>
                                            </div>
                                        </Row>

                                    </form>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
};

export default CreateCampaign;
