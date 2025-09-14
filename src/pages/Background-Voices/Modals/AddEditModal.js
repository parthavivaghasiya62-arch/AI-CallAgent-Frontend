import React, { useEffect, useState } from "react"
import { isEmpty } from "lodash"
import "../../../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import * as Yup from "yup"
import { useFormik } from "formik"
import { useSelector, useDispatch } from "react-redux"
import { useBeforeunload } from "react-beforeunload"

import {
  Button,
  Col,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Input,
  FormFeedback,
  Label,
  Spinner,
  Progress,  // Import Progress for the progress bar
} from "reactstrap"
import { setBackgroundVoiceState, selectBackgroundVoiceDetails, selectBackgroundVoiceUploadProgress } from "redux/background-voice/slice"
import { useSaveBackgroundVoiceMutation } from "redux/background-voice/api"
import { showError, showToaster } from "helpers"

function AddEditVoiceModal({
  isEdit,
  openModal,
  setOpenModal,
  setLoadList,
  setIsEdit,
}) {
  const dispatch = useDispatch()
  const voice = useSelector(selectBackgroundVoiceDetails);
  const uploadProgress = useSelector(selectBackgroundVoiceUploadProgress); // Get upload progress from the state

  const [audioFile, setAudioFile] = useState(null)
  const [audioURL, setAudioURL] = useState(voice?.url || null);

  useEffect(() => {
    if (voice?.url) {
      setAudioURL(voice?.url)
    }
  }, [voice]);

  useBeforeunload(() => "You may lose your data")

  const validationSchema = {
    name: Yup.string()
      .trim()
      .required("Please enter Voice Name")
      .min(3, "Name should have minimum 3 characters")
      .max(50, "Name should have maximum 50 characters"),
    audio: Yup.mixed().nullable().required("Please upload an audio file"),
  }

  const initialValues = {
    name: (voice && voice.name) || "",
    audio: voice?.url || null, // will handle file input separately
  }

  const [save, SaveAPI] = useSaveBackgroundVoiceMutation()

  // formik validation & initialization
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: initialValues,
    validationSchema: Yup.object(validationSchema),
    onSubmit: async values => {
      const formData = new FormData()
      formData.append("name", values.name);
      if (audioFile) {
        formData.append("file", audioFile)
      };

      if (isEdit) {
        formData.append("voiceId", voice?._id)
      };

      try {
        const result = await save(formData).unwrap()
        setLoadList(state => !state)
        showToaster("success", result.message, "Success")
        toggle()
        validation.resetForm()
      } catch (error) {
        console.log(error);
        showError(error)
      }
    }
  })


  const toggle = () => {
    if (openModal) {
      setOpenModal(!openModal)
      dispatch(setBackgroundVoiceState({ voice: null }));
      console.log('validation.values', validation.values)
      validation.resetForm()
      setAudioFile(null)
      setAudioURL(null)
      setIsEdit(false)
    }
  }

  const handleAudioChange = e => {
    const file = e.target.files[0]
    if (file) {
      setAudioFile(file)
      const url = URL.createObjectURL(file)
      setAudioURL(url);

      validation.setValues({ ...validation.values, audio: url })
    }
  }

  return (
    <React.Fragment>
      <Modal isOpen={openModal} toggle={toggle} backdrop={"static"} centered={true}>
        <ModalHeader toggle={toggle} tag="h4">
          {!isEdit ? "Create Background Voice" : "Edit Background Voice"}
        </ModalHeader>
        <ModalBody>
          <Form
            onSubmit={e => {
              e.preventDefault()
              validation.handleSubmit()
              return false
            }}
          >
            <Row>
              <Col className="col-12">
                {/* name */}
                <div className="mb-3">
                  <Label className="form-label">Name*</Label>
                  <Input
                    name="name"
                    type="text"
                    placeholder="Enter Voice Name"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.name || ""}
                    invalid={
                      validation.touched.name && validation.errors.name
                        ? true
                        : false
                    }
                  />
                  {validation.touched.name && validation.errors.name ? (
                    <FormFeedback type="invalid">
                      {validation.errors.name}
                    </FormFeedback>
                  ) : null}
                </div>

                {/* audio file */}
                <div className="mb-3">
                  <Label className="form-label">Audio File*</Label>
                  <Input
                    name="audio"
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioChange}
                    onBlur={validation.handleBlur}
                    invalid={validation.touched.audio && validation.errors.audio ? true : false}
                  />
                  {validation.touched.audio && validation.errors.audio ? (
                    <FormFeedback type="invalid">
                      {validation.errors.audio}
                    </FormFeedback>
                  ) : null}
                </div>

                {/* audio player for uploaded file */}
                {audioURL && (
                  <div className="mb-3">
                    <Label className="form-label">Preview Audio</Label>
                    <audio controls src={audioURL} className="w-100" />
                  </div>
                )}

                {/* Progress Bar */}
                {SaveAPI.isLoading && uploadProgress > 0 && (
                  <div className="mb-3">
                    <Label className="form-label">Upload Progress</Label>
                    <Progress value={uploadProgress}>
                      {`${uploadProgress}%`}
                    </Progress>
                  </div>
                )}
              </Col>
            </Row>
            <Row>
              <Col>
                <div className="text-end">
                  <Button
                    type="submit"
                    className="btn btn-success save-voice"
                    color="success"
                    disabled={SaveAPI.isLoading}
                  >
                    {!SaveAPI.isLoading ? (
                      <span>
                        {isEdit ? "Save" : "Create"}
                      </span>
                    ) : (
                      <>
                        <span>
                          {!isEdit ? "Saving..." : "Updating changes..."}
                        </span>
                        <Spinner size="sm"></Spinner>
                      </>
                    )}
                  </Button>
                </div>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </React.Fragment>
  )
}

export default AddEditVoiceModal
