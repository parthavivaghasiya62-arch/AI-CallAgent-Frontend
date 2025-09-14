import React, { useCallback, useState } from "react"
import { Col, Row, Card, CardBody, Container, Button } from "reactstrap"

//Import Breadcrumb
import Breadcrumbs from "../../../components/Common/Breadcrumb"
import { Helmet } from "react-helmet"
import "../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import List from "./List"

const Campaigns = props => {
  const [loadList, setLoadList] = useState(true);
  const [openDetailModal, setOpenDetailModal] = useState(false)

  const BreadcrumbDetails = {
    breadcrumbItem: {
      label: 'List',
      link: 'campaigns'
    },
    paths: [
      {
        label: 'Campaigns',
        link: 'campaigns'
      }
    ]
  }
  const onView = (companyId) => {

  }

  return (
    <React.Fragment>
      <Helmet>
        <title>Campaigns | AI Dialer</title>
      </Helmet>

      <div className="page-content">
        <Container fluid>
          <Breadcrumbs breadcrumbDetails={BreadcrumbDetails} />
          <Row>
            <Col xs="12">
              <Card>
                <CardBody>
                  <List
                    load={loadList}
                    onView={onView}
                  />
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  )
}

export default Campaigns
