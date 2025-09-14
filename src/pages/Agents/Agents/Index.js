import React, { useCallback, useState } from "react"
import { Col, Row, Card, CardBody, Container, Button } from "reactstrap"

//Import Breadcrumb
import Breadcrumbs from "../../../components/Common/Breadcrumb"
import { Helmet } from "react-helmet"
import "../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import List from "./List"
import { showError, showToaster } from "helpers"
import { useDispatch } from "react-redux"
import { selectAgentDetails, setAgentState } from "redux/user/slice"
import { useGetAgentMutation } from "redux/user/api"
import AddEditAgentModal from "../Modals/AddEditModal"

const Agents = props => {
  const dispatch = useDispatch()
  const [isEdit, setIsEdit] = useState(false)
  const [openAddEditModal, setOpenAppEditModal] = useState(false)
  const [loadList, setLoadList] = useState(true)
  const [get, GetAPI] = useGetAgentMutation()

  const onAdd = () => {
    setOpenAppEditModal(true)
  }

  const onEdit = async id => {
    try {
      const result = await get({ userId: id }).unwrap();
      dispatch(setAgentState({ agent: result.data }))
      setIsEdit(true)
      setOpenAppEditModal(true)
    } catch (error) {
      showError(error)
    }
  }

  const BreadcrumbDetails = {
    breadcrumbItem: {
      label: 'List',
      link: 'agents'
    },
    paths: [
      {
        label: 'Agents',
        link: 'agents'
      }
    ]
  }


  return (
    <React.Fragment>
      <Helmet>
        <title>Agents | AI Dialer</title>
      </Helmet>

      <div className="page-content">
        <Container fluid>
          <Breadcrumbs breadcrumbDetails={BreadcrumbDetails} />
          <Row>
            <Col xs="12">
              <Card>
                <CardBody>
                  <div className="text-sm-end">
                    <Button
                      type="button"
                      color="primary"
                      className="btn  me-2"
                      onClick={onAdd}
                    >
                      <i className="mdi mdi-plus-circle-outline me-1" />
                      Create New
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12">
              <Card>
                <CardBody>
                  <List
                    load={loadList}
                    setIsEdit={setIsEdit}
                    onEdit={onEdit}
                  />
                </CardBody>
              </Card>
            </Col>
          </Row>

          <AddEditAgentModal
            isEdit={isEdit}
            openModal={openAddEditModal}
            setOpenModal={setOpenAppEditModal}
            setLoadList={setLoadList}
            setIsEdit={setIsEdit}
          />

        </Container>
      </div>
    </React.Fragment>
  )
}

export default Agents
