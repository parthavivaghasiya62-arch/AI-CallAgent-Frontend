import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
    Button,
    Card,
    CardBody,
    Col,
    Container,
    Row,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
} from "reactstrap";
import classnames from "classnames";
import { useLocation, useNavigate } from "react-router-dom";

// Import components for tabs
import Overview from "./Overview/Index";
import Jobs from "./Jobs/Index";
import Leads from "./Leads/Index";
import Tools from "./Tools/Index";

// Import Breadcrumb
import Breadcrumbs from "components/Common/Breadcrumb";

const CampaignDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Default active tab from query params or fallback to "1"
    const query = new URLSearchParams(location.search);
    const initialTab = query.get("tab") || "1";

    const [activeTab, setActiveTab] = useState(initialTab);

    // Handle tab toggle
    const toggleTab = (tab) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
            navigate({
                search: `?tab=${tab}`, // Set query param for tab
            });
        }
    };

    useEffect(() => {
        setActiveTab(initialTab); // Sync tab from query param on mount
    }, [initialTab]);

    return (
        <React.Fragment>
            <div className="page-content">
                <Container fluid>

                    <Breadcrumbs breadcrumbDetails={{
                        breadcrumbItem: { label: 'Create', link: 'campaigns/create' },
                        paths: [{ label: 'Campaigns', link: 'campaigns' }]
                    }} />

                    <Row>
                        <Col lg="12">
                            <Card>
                                <CardBody>
                                    {/* General Info Section */}
                                    <div className="d-flex">
                                        <div className="flex-grow-1 overflow-hidden">
                                            <h5 className="text-truncate font-size-15">Skote Dashboard UI</h5>
                                            <p className="text-muted">Separate existence is a myth. For science, music, sport, etc.</p>
                                        </div>
                                    </div>

                                    {/* Tab Navigation */}
                                    <ul className="nav nav-tabs nav-tabs-custom nav-justified" role="tablist">
                                        <NavItem>
                                            <NavLink
                                                className={classnames({ active: activeTab === "1" })}
                                                onClick={() => toggleTab("1")}
                                            >
                                                Overview
                                            </NavLink>
                                        </NavItem>
                                        <NavItem>
                                            <NavLink
                                                className={classnames({ active: activeTab === "2" })}
                                                onClick={() => toggleTab("2")}
                                            >
                                                Jobs
                                            </NavLink>
                                        </NavItem>
                                        <NavItem>
                                            <NavLink
                                                className={classnames({ active: activeTab === "3" })}
                                                onClick={() => toggleTab("3")}
                                            >
                                                Leads
                                            </NavLink>
                                        </NavItem>
                                        <NavItem>
                                            <NavLink
                                                className={classnames({ active: activeTab === "4" })}
                                                onClick={() => toggleTab("4")}
                                            >
                                                Tools
                                            </NavLink>
                                        </NavItem>
                                        <NavItem>
                                            <NavLink
                                                className={classnames({ active: activeTab === "5" })}
                                                onClick={() => toggleTab("5")}
                                            >
                                                Playground
                                            </NavLink>
                                        </NavItem>
                                    </ul>

                                    {/* Tab Content */}
                                    <TabContent activeTab={activeTab} className="p-3">
                                        <TabPane tabId="1">
                                            <Overview />
                                        </TabPane>
                                        <TabPane tabId="2">
                                            <Jobs />
                                        </TabPane>
                                        <TabPane tabId="3">
                                            <Leads />
                                        </TabPane>
                                        <TabPane tabId="4">
                                            <Tools />
                                        </TabPane>
                                        <TabPane tabId="5">
                                            <Tools />
                                        </TabPane>
                                    </TabContent>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
};

export default CampaignDetails;
