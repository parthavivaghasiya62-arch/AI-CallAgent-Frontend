import React, { useEffect } from "react";
import {
  Container,
  Col,
  Row,
} from "reactstrap";
import { Helmet } from "react-helmet";
import Breadcrumbs from "../../components/Common/Breadcrumb";

const BreadcrumbDetails = {
  breadcrumbItem: {
    label: 'Dashboard',
    link: 'dashboard'
  },
  paths: []
}


const Dashboard = (props) => {
  return (
    <React.Fragment>
      <Helmet>
        <title>Dashboard | AI Dailer</title>
      </Helmet>

      <div className="page-content">
        <Container fluid>
          <Breadcrumbs breadcrumbDetails={BreadcrumbDetails} />

          <Row>
            <Col xs="12">

            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
