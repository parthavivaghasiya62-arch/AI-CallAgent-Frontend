import React, { useCallback, useState } from "react"
import { Col, Row, Card, CardBody, Container, Button } from "reactstrap"

//Import Breadcrumb
import Breadcrumbs from "../../../components/Common/Breadcrumb"
import { Helmet } from "react-helmet"
import "../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import List from "./List"
import { useDispatch } from "react-redux"
import CompanyDetailsModal from "../Modals/Detail"

const Company = props => {
  const [loadList, setLoadList] = useState(true);
  const [openDetailModal, setOpenDetailModal] = useState(false)
  const [companyId, setCompanyId] = useState('');

  const BreadcrumbDetails = {
    breadcrumbItem: {
      label: 'List',
      link: 'companies'
    },
    paths: [
      {
        label: 'Companies',
        link: 'companies'
      }
    ]
  }
  const onView = (companyId) => {
    setCompanyId(companyId);
    setOpenDetailModal(true);
  }

  return (
    <React.Fragment>
      <Helmet>
        <title>Companies | AI Dialer</title>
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

          <CompanyDetailsModal
            openModal={openDetailModal}
            setOpenModal={setOpenDetailModal}
            setLoadList={setLoadList}
            companyId={companyId}
          />
        </Container>
      </div>
    </React.Fragment>
  )
}

export default Company
