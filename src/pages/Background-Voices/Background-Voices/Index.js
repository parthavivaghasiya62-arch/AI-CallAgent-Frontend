import React, { useCallback, useState } from "react"
import { Col, Row, Card, CardBody, Container, Button } from "reactstrap"

//Import Breadcrumb
import Breadcrumbs from "../../../components/Common/Breadcrumb"
import { Helmet } from "react-helmet"
import "../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import List from "./List"
import { showError, showToaster } from "helpers"
import { useDispatch } from "react-redux"
import { setBackgroundVoiceState, resetBackgroundVoiceState } from "redux/background-voice/slice"
import { useGetBackgroundVoiceMutation } from "redux/background-voice/api"
import AddEditVoiceModal from "../Modals/AddEditModal"

const BackgroundVoice = props => {
  const dispatch = useDispatch()
  const [isEdit, setIsEdit] = useState(false)
  const [openAddEditModal, setOpenAppEditModal] = useState(false)
  const [loadList, setLoadList] = useState(true)
  const [get, GetAPI] = useGetBackgroundVoiceMutation()

  const onAdd = () => {
    setOpenAppEditModal(true)
  }

  const onEdit = async id => {
    try {
      const result = await get({ voiceId: id }).unwrap();
      console.log(result)
      dispatch(setBackgroundVoiceState({ voice: result.data }))
      setIsEdit(true)
      setOpenAppEditModal(true)
    } catch (error) {
      showError(error)
    }
  }

  const BreadcrumbDetails = {
    breadcrumbItem: {
      label: 'List',
      link: 'background-voices'
    },
    paths: [
      {
        label: 'Background Voices',
        link: 'background-voices'
      }
    ]
  }


  return (
    <React.Fragment>
      <Helmet>
        <title>Background Voices | AI Dialer</title>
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
                      className="btn mb-2 me-2"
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

          <AddEditVoiceModal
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

export default BackgroundVoice
