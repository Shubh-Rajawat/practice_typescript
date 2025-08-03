import { useContext, useState } from "react";
import Button from "../button";
import { Heading, Text, Modal, List } from "rsuite";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "../checkbox";
import { useNavigate } from "react-router-dom";
import { sendOTP } from "@/api/otp";
import toastMessage from "@/utils/common/toastMessage";
import { setStorage } from "@/utils/storage";

const PhoneNumberPicker = ({
  data = [],
  handleClose,
}: {
  data: any[];
  handleClose: () => void;
}) => {
  const { translation } = useContext(LanguageContext);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const maskPhoneNumber = (number: string) => {
    return number.slice(0, -4).replace(/./g, "*") + number.slice(-4);
  };

  const handleSelect = (phone: string) => {
    setPhoneNumber(phone);
  };

  const handleSendOTP = async () => {
    setLoading(true);
    try {
      const data = await sendOTP({
        type: "phone",
        phoneNumber,
      });

      if (data) {
        toastMessage("success", data.message);

        await setStorage(phoneNumber, "phoneNumber");

        setTimeout(() => {
          setLoading(false);
          navigate(`/authentication/otp/phone`);
        }, 2000);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <div>
      <Heading style={{ marginBottom: "0.5rem" }}>
        {translation.your_phone_numbers}
      </Heading>
      <Text>{translation.your_phone_numbers_description}</Text>
      <div style={{ padding: "1.5rem 0" }}>
        <List bordered hover>
          {data.map((el, i) => {
            return (
              <List.Item key={i} onClick={() => handleSelect(el)}>
                <Checkbox
                  name={`phoneNumber`}
                  label={maskPhoneNumber(el)}
                  checked={el === phoneNumber}
                  onChange={() => handleSelect(el)}
                />
              </List.Item>
            );
          })}
        </List>
      </div>
      <Modal.Footer>
        <Button
          appearance="default"
          text={translation.cancel}
          onClick={handleClose}
        />
        {phoneNumber !== "" && (
          <Button
            appearance={"primary"}
            text={translation.submit}
            onClick={handleSendOTP}
            loading={loading}
          />
        )}

        {/* {phoneNumber !== "" && isSentCode && (
          <Button
            appearance={"primary"}
            text={translation.proceed}
            onClick={handleProceed}
            loading={loading}
          />
        )} */}
      </Modal.Footer>
    </div>
  );
};

export default PhoneNumberPicker;
