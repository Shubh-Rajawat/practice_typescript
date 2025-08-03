import DropdownButton from "@/components/button/dropdownButton";
import { useContext, useEffect, useState } from "react";
import "react-calendar/dist/Calendar.css";
import moment from "moment";
import {
  Stack,
  Modal,
  Text,
  List,
  Heading,
  TagGroup,
  Tag,
  IconButton,
} from "rsuite";
import Button from "@/components/button";
import Input from "@/components/input";
import { LanguageContext } from "@/context/LanguageContext";
import useScreenSize from "@/hooks/useScreenSize";
import { GETParameters } from "@/types/Schedule";
import {
  useFetchAllSchedules,
  useFetchScheduleByAppointmentNumber,
} from "@/hooks/useSchedules";
import { useFormik } from "formik";
import * as Yup from "yup";
import Icon from "@/components/icon";
import { Link, useNavigate } from "react-router-dom";
import Loading from "@/components/loader";
import toastMessage from "@/utils/common/toastMessage";
import capitalizeText from "@/utils/common/capitalizeText";

function AppointmentSearch() {
  const { translation } = useContext(LanguageContext);
  const { loadingSchedules, schedules, fetchScheduleByAppointmentNumber } =
    useFetchScheduleByAppointmentNumber();
  const { isPhone, isTablet } = useScreenSize();
  const navigate = useNavigate();
  const validationSchema = Yup.object({
    search: Yup.string().required(translation.search_is_empty),
  });

  const formik = useFormik<GETParameters>({
    initialValues: {
      search: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        if (!values.search || values.search === "")
          return toastMessage("error", "Missing field: Appointment Number");
        await fetchScheduleByAppointmentNumber({
          offset: 0,
          limit: 10,
          appointmentNo: values?.search?.replace(/ /g, ""),
        });
      } catch (error: any) {}
    },
  });

  return (
    <>
      <Stack>
        <Stack.Item>
          <DropdownButton
            noCaret
            title={
              <Text className="textPrimary">
                {translation.find_appointment}
              </Text>
            }
            minWidth={isPhone || isTablet ? "70vw" : "20vw"}
            startIcon="search"
            appearance="ghost"
            size="md"
            placement="bottomStart"
          >
            <div className="card">
              <div className="card-body">
                <Heading level={3} style={{ marginBottom: "1rem" }}>
                  {translation.search_appointment}
                </Heading>
                <Input
                  name="search"
                  leftIcon="search"
                  placeholder={translation.search + "..."}
                  value={formik.values.search}
                  onChange={(value: string) =>
                    formik.setFieldValue("search", value)
                  }
                  error={formik.errors.search}
                />
                <Button
                  text={translation.search}
                  onClick={formik.handleSubmit}
                  loading={formik.isSubmitting}
                />
              </div>
              {loadingSchedules ? (
                <center>
                  <Loading />
                </center>
              ) : (
                schedules &&
                schedules?.length > 0 && (
                  <div
                    style={{
                      // backgroundColor: "var(--rs-gray-100)",
                      padding: "0.5rem",
                    }}
                  >
                    <Heading
                      level={6}
                    >{`${schedules?.length} ${translation.result_found}`}</Heading>
                  </div>
                )
              )}
              <List hover>
                {schedules &&
                  schedules?.map((el: any, i: number) => {
                    const status = el.request.status;
                    return (
                      <List.Item
                        key={i}
                        size="sm"
                        style={{
                          paddingLeft: "1rem",
                          paddingRight: "1rem",
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          navigate(
                            `/pre-enrollment/action/schedule/success/${el._id}`
                          )
                        }
                      >
                        <Stack wrap spacing={16}>
                          <Stack.Item grow={1}>
                            <div>
                              <Link
                                to={`/pre-enrollment/action/schedule/success/${el._id}`}
                                className="textBold"
                              >{`${el.appointmentDate} ${el.timeSlot.time}`}</Link>
                            </div>
                            <div style={{ marginBottom: 8 }}>
                              <Text>{el.center.name}</Text>
                            </div>
                            <div>
                              {status && (
                                <TagGroup>
                                  <Tag
                                    color={
                                      status === "REVIEW_IN_PROGRESS"
                                        ? "orange"
                                        : status === "approved"
                                        ? "green"
                                        : undefined
                                    }
                                  >
                                    {capitalizeText(status?.replace(/_/g, " "))}
                                  </Tag>
                                </TagGroup>
                              )}
                            </div>
                          </Stack.Item>
                          <Stack.Item>
                            <IconButton
                              size="xs"
                              icon={<Icon name="chevron_right" />}
                            />
                          </Stack.Item>
                        </Stack>
                      </List.Item>
                    );
                  })}
              </List>
            </div>
          </DropdownButton>
        </Stack.Item>
      </Stack>
    </>
  );
}

export default AppointmentSearch;
