import React, { useState } from "react";

// Redux
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import withRouter from "components/Common/withRouter";
import { useNavigate } from "react-router-dom";

// Redux slices and APIs
import { setCredentials } from "../../redux/auth/slice";
import { useLoginMutation } from "redux/auth/api";

// Formik validation
import * as Yup from "yup";
import { useFormik } from "formik";

// UI components
import {
  Row,
  Col,
  CardBody,
  Card,
  Container,
  Form,
  Input,
  Label,
  FormFeedback,
  Button,
  Spinner,
  Alert,
} from "reactstrap";

// Other imports
import { Helmet } from "react-helmet";
import { showError } from "helpers";

// Import images
import profile from "../../assets/images/profile-img.png";
import logo from "../../assets/images/logo.svg";
import lightlogo from "../../assets/images/logo-light.svg";

const Login = (props) => {
  // Meta title
  document.title = "Login | AI Dialer";

  const [passwordShow, setPasswordShow] = useState(false);

  const dispatch = useDispatch();
  const [login, loginAPI] = useLoginMutation();
  const navigate = useNavigate();

  // Formik validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .required("Please enter your email")
        .email("Please enter a valid email"),
      password: Yup.string()
        .required("Please enter your password")
        .min(8, "Password should have minimum 8 alphanumeric characters")
        .max(20, "Password should have maximum 20 alphanumeric characters"),
    }),
    onSubmit: async (values) => {
      try {
        const result = await login(values).unwrap();
        localStorage.setItem("refreshToken", result.data.refreshToken);
        dispatch(setCredentials(result.data));
        navigate("/dashboard", { replace: true });
      } catch (error) {
        showError(error);
      }
    },
  });

  return (
    <React.Fragment>
      <Helmet>
        <title>Sign In | AI Dialer</title>
      </Helmet>
      <div className="account-pages my-5 pt-sm-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} lg={6} xl={5}>
              <Card className="overflow-hidden">
                <div className="bg-primary bg-soft">
                  <Row>
                    <Col className="col-7">
                      <div className="text-primary p-4">
                        <h5 className="text-primary">Welcome Back!</h5>
                        <p>Sign in to continue to AI Dialer.</p>
                      </div>
                    </Col>
                    <Col className="col-5 align-self-end">
                      <img src={profile} alt="" className="img-fluid" />
                    </Col>
                  </Row>
                </div>
                <CardBody className="pt-0">
                  <div className="auth-logo">
                    <Link to="/" className="auth-logo-light">
                      <div className="avatar-md profile-user-wid mb-4">
                        <span className="avatar-title rounded-circle bg-light">
                          <img
                            src={lightlogo}
                            alt=""
                            className="rounded-circle"
                            height="34"
                          />
                        </span>
                      </div>
                    </Link>
                    <Link to="/" className="auth-logo-dark">
                      <div className="avatar-md profile-user-wid mb-4">
                        <span className="avatar-title rounded-circle bg-light">
                          <img
                            src={logo}
                            alt=""
                            className="rounded-circle"
                            height="34"
                          />
                        </span>
                      </div>
                    </Link>
                  </div>
                  <div className="p-2">
                    <Form
                      className="form-horizontal"
                      onSubmit={(e) => {
                        e.preventDefault();
                        validation.handleSubmit();
                        return false;
                      }}
                    >
                      {/* Error Alert */}
                      {loginAPI.isError && (
                        <Alert color="danger">
                          {loginAPI.error.data?.message || "An error occurred"}
                        </Alert>
                      )}

                      <div className="mb-3">
                        <Label className="form-label">Email</Label>
                        <Input
                          name="email"
                          className="form-control"
                          placeholder="Enter email"
                          type="text"
                          autoComplete="off"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.email || ""}
                          invalid={
                            validation.touched.email && validation.errors.email
                              ? true
                              : false
                          }
                        />
                        {validation.touched.email && validation.errors.email ? (
                          <FormFeedback type="invalid">
                            {validation.errors.email}
                          </FormFeedback>
                        ) : null}
                      </div>

                      <div className="mb-3">
                        <Label className="form-label">Password</Label>
                        <div className="input-group auth-pass-inputgroup">
                          <Input
                            name="password"
                            value={validation.values.password || ""}
                            type={passwordShow ? "text" : "password"}
                            placeholder="Enter Password"
                            autoComplete="off"
                            onChange={validation.handleChange}
                            onBlur={validation.handleBlur}
                            invalid={
                              validation.touched.password &&
                              validation.errors.password
                                ? true
                                : false
                            }
                          />
                          <button
                            onClick={() => setPasswordShow(!passwordShow)}
                            className="btn btn-light"
                            type="button"
                            id="password-addon"
                          >
                            <i
                              className={`mdi ${
                                !passwordShow
                                  ? "mdi-eye-outline"
                                  : "mdi-eye-off-outline"
                              }`}
                            ></i>
                          </button>
                          {validation.touched.password &&
                          validation.errors.password ? (
                            <FormFeedback type="invalid">
                              {validation.errors.password}
                            </FormFeedback>
                          ) : null}
                        </div>
                      </div>

                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="customControlInline"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="customControlInline"
                        >
                          Remember me
                        </label>
                      </div>

                      <div className="mt-3 d-grid">
                        <Button
                          className="btn btn-primary btn-block"
                          color="primary"
                          type="submit"
                          disabled={loginAPI.isLoading}
                        >
                          {!loginAPI.isLoading ? (
                            "Sign In"
                          ) : (
                            <>
                              <Spinner size="sm" />
                              <span> Signing In... </span>
                            </>
                          )}
                        </Button>
                      </div>

                      {/* Remove Social Login if not needed */}
                      {/* <div className="mt-4 text-center">
                        <h5 className="font-size-14 mb-3">Sign in with</h5>
                        <ul className="list-inline">
                          <li className="list-inline-item">
                            <Link
                              to="#"
                              className="social-list-item bg-primary text-white border-primary"
                            >
                              <i className="mdi mdi-facebook" />
                            </Link>
                          </li>{" "}
                          <li className="list-inline-item">
                            <Link
                              to="#"
                              className="social-list-item bg-info text-white border-info"
                            >
                              <i className="mdi mdi-twitter" />
                            </Link>
                          </li>{" "}
                          <li className="list-inline-item">
                            <Link
                              to="#"
                              className="social-list-item bg-danger text-white border-danger"
                            >
                              <i className="mdi mdi-google" />
                            </Link>
                          </li>
                        </ul>
                      </div> */}

                      <div className="mt-4 text-center">
                        <Link to="#" disabled className="text-muted">
                          <i className="mdi mdi-lock me-1" /> Forgot your
                          password?
                        </Link>
                      </div>
                    </Form>
                  </div>
                </CardBody>
              </Card>
              <div className="mt-5 text-center">
                {/* <p>
                  Don't have an account?{" "}
                  <Link to="/register" className="fw-medium text-primary">
                    {" "}
                    Signup now{" "}
                  </Link>{" "}
                </p> */}
                <p>
                  © {new Date().getFullYear()} AI Dialer. Built with{" "}
                  <i className="mdi mdi-heart text-danger" /> by Joe
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default withRouter(Login);
