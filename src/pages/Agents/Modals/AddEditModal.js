import React, { useState, useEffect, useRef } from "react"
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Row,
  Col,
  Label,
  Input,
  FormFeedback,
  Spinner,
} from "reactstrap"
import Select from "react-select"
import { useFormik } from "formik"
import * as Yup from "yup"
import { useGet11LabsVoicesMutation } from "redux/setting/api"
import { useSaveAgentMutation } from "redux/user/api"
import { showError, showToaster } from "helpers"
import { useDispatch, useSelector } from "react-redux"
import { selectAgentDetails, setAgentState } from "redux/user/slice"

const AddEditAgentModal = ({
  isEdit,
  openModal,
  setOpenModal,
  setLoadList,
  setIsEdit,
}) => {
  const dispatch = useDispatch()
  const agentDetails = useSelector(selectAgentDetails)
  console.log(`agentDetails`, agentDetails)
  const [voiceProvider, setVoiceProvider] = useState(agentDetails?.voiceProvider || "")
  const [voiceOptions, setVoiceOptions] = useState([])
  const [selectedVoiceId, setSelectedVoiceId] = useState(agentDetails?.voiceId || null)
  const [playingPreview, setPlayingPreview] = useState(null) // Track the currently playing audio
  const audioRef = useRef(new Audio()) // Ref for the HTML5 audio player

  const [get11LabsVoices] = useGet11LabsVoicesMutation()
  const [saveAgent, { isLoading }] = useSaveAgentMutation()

  // Form validation using Yup
  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
  })

  // Formik for form handling and validation
  const formik = useFormik({
    initialValues: {
      firstName: agentDetails?.firstName || "",
      lastName: agentDetails?.lastName || "",
      voiceProvider: agentDetails?.voiceProvider || "openai",
      voiceId: agentDetails?.voiceId || "",
    },
    validationSchema: validationSchema,
    onSubmit: async values => {
      try {
        if (voiceProvider === '11labs') {
          const voice = voiceOptions.find((elem) => {
            return elem.value === values.voiceId
          })
          values.previewUrl = voice?.previewUrl
        };

        if (isEdit) {
          values.userId = agentDetails?._id
        }

        const result = await saveAgent(values).unwrap()
        showToaster("success", result.message, "Success")
        setLoadList(state => !state)
        toggle()
        formik.resetForm()
      } catch (error) {
        showError(error)
      }
    },
  });


  useEffect(() => {
    formik.setValues({
      firstName: agentDetails?.firstName,
      lastName: agentDetails?.lastName,
      voiceProvider: agentDetails?.voiceProvider || "openai",
      voiceId: agentDetails?.voiceId || ''
    });
    setVoiceProvider(agentDetails?.voiceProvider || "openai")
    if (agentDetails?.voiceId && agentDetails?.voiceProvider != 'openai') {
      setSelectedVoiceId(agentDetails?.voiceId)
    }
  }, [agentDetails])

  // Fetch the voices from 11 Labs when the voice provider is "11labs"
  useEffect(() => {
    if (voiceProvider === "11labs") {
      load11LabsVoices()
    }
    // Clean up audio when the component unmounts
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [voiceProvider])

  const load11LabsVoices = async () => {
    try {
      const response = await get11LabsVoices().unwrap()
      const voiceOptions = response.data.map(voice => ({
        value: voice.voiceId,
        label: voice.name,
        description: voice.labels?.description,
        accent: voice.labels?.accent,
        previewUrl: voice.preview_url,
      }))
      setVoiceOptions(voiceOptions)
    } catch (error) {
      showError(error)
    }
  }

  // Handle play/pause of audio preview
  const handleVoicePreview = (previewUrl) => {
    if (playingPreview === previewUrl) {
      // If currently playing, pause it
      audioRef.current.pause()
      setPlayingPreview(null)
    } else {
      // If another audio is playing, stop it
      if (audioRef.current) {
        audioRef.current.pause()
      }
      // Load and play the new audio
      audioRef.current = new Audio(previewUrl)
      audioRef.current.play()
      setPlayingPreview(previewUrl)

      // Stop the audio when it ends
      audioRef.current.onended = () => {
        setPlayingPreview(null)
      }
    }
  }

  // Custom option rendering for 11 Labs voices in the dropdown
  const renderVoiceOption = ({ label, previewUrl, description, accent }) => (
    <div className="d-flex justify-content-between align-items-center">
      <div>
        <strong>{label}</strong>
        <br />
        <small>{accent ? `Accent: ${accent}, ` : ""}{description}</small>
      </div>
      <Button
        size="sm"
        color="info"
        onClick={(e) => {
          e.stopPropagation() // Prevent selecting the option on click
          handleVoicePreview(previewUrl)
        }}
      >
        {playingPreview === previewUrl ? "Pause" : "Preview"}
      </Button>
    </div>
  )

  const toggle = () => {
    if (openModal) {
      console.log('2232132', 'resiting')
      setOpenModal(!openModal)
      formik.resetForm()
      setVoiceOptions([]) // Reset voice options
      setSelectedVoiceId(null)
      setPlayingPreview(null)
      setIsEdit(false)
      dispatch(setAgentState({ agent: {} }))
    }
  }

  return (
    <Modal isOpen={openModal} toggle={toggle} backdrop="static" centered>
      <ModalHeader toggle={toggle}>
        {isEdit ? "Edit Agent" : "Add Agent"}
      </ModalHeader>
      <ModalBody>
        <Form onSubmit={formik.handleSubmit}>
          <Row className="mb-3">
            <Col md={12}>
              <Label>First Name</Label>
              <Input
                name="firstName"
                type="text"
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.firstName && !!formik.errors.firstName}
              />
              {formik.touched.firstName && formik.errors.firstName && (
                <FormFeedback>{formik.errors.firstName}</FormFeedback>
              )}
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={12}>
              <Label>Last Name</Label>
              <Input
                name="lastName"
                type="text"
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.lastName && !!formik.errors.lastName}
              />
              {formik.touched.lastName && formik.errors.lastName && (
                <FormFeedback>{formik.errors.lastName}</FormFeedback>
              )}
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={12}>
              <Label>Voice Provider</Label>
              <Input
                type="select"
                name="voiceProvider"
                value={formik.values.voiceProvider}
                onChange={e => {
                  formik.setFieldValue("voiceProvider", e.target.value)
                  setVoiceProvider(e.target.value)
                }}
              >
                <option value="openai">OpenAI</option>
                <option value="11labs">11 Labs</option>
              </Input>
            </Col>
          </Row>

          {voiceProvider === "11labs" && (
            <Row className="mb-3">
              <Col md={12}>
                <Label>Voice ID</Label>
                <Select
                  name="voiceId"
                  options={voiceOptions}
                  onChange={option => {
                    formik.setFieldValue("voiceId", option.value) // Explicitly set voiceId in formik values
                    setSelectedVoiceId(option.value)
                  }}
                  formatOptionLabel={renderVoiceOption}
                  value={voiceOptions.find(option => option.value === selectedVoiceId)}
                  menuPlacement="top"  // Opens the dropdown above the element
                  menuShouldScrollIntoView={false} // Prevents page scroll
                />
              </Col>
            </Row>
          )}

          <Row className="mt-4">
            <Col md={12} className="text-end">
              <Button
                type="submit"
                color="success"
                disabled={isLoading}
              >
                {isLoading ? <Spinner size="sm" /> : isEdit ? "Save" : "Create"}
              </Button>
            </Col>
          </Row>
        </Form>
      </ModalBody>
    </Modal>
  )
}

export default AddEditAgentModal
