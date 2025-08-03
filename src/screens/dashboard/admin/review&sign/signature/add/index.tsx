import Button from "@/components/button";
import Input from "@/components/input";
import { LanguageContext } from "@/context/LanguageContext";
import React, { useContext, useState, useRef, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Modal, Header, Text, Checkbox, Stack, Heading, Tabs, Panel } from "rsuite";
import Radio from "@/components/radio";
import StackItem from "rsuite/esm/Stack/StackItem";
import moment from "moment";
import pkiExample from "@/assets/pki/example.png";
import Icon from "@/components/icon";

interface AddSignatureProps {
  positions: any;
  handleClose: () => void;
  onAddSignatureToDocument: (positions: any, signature: any) => void;
}

const AddSignature: React.FC<AddSignatureProps> = ({
  positions,
  handleClose,
  onAddSignatureToDocument,
}) => {
  const { translation } = useContext(LanguageContext);
  const [readySignature, setReadySignature] = useState<any>({});
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [signatureInclude, setSignatureInclude] = useState([
    "name",
    "date",
    "reason",
  ]);
  const [activeTab, setActiveTab] = useState('digital');
  const [signatureText, setSignatureText] = useState('');
  const [signatureStyle, setSignatureStyle] = useState('cursive');
  const [signatureColor, setSignatureColor] = useState('#000000');
  const [signatureSize, setSignatureSize] = useState(24);
  
  // Drawing signature states
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnSignature, setDrawnSignature] = useState<string | null>(null);

  const validationSchema = Yup.object({
    file: Yup.mixed()
      .nullable()
      .test("file-required", translation.file_required, function (value) {
        if (value) {
          return true;
        }
        return this.createError({ message: translation.file_required });
      }),
    password: Yup.string()
      .required(translation.password_required)
      .typeError(translation.password_required),
  });

  const formik = useFormik({
    initialValues: {
      file: null,
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      console.log("Form Values:", values);
      setReadySignature({
        isReady: true,
        name: "TestEDSCertificate(Test Certificate)",
        issuedBy: "Issued by GovCA",
        expires: "2025.09.09 1:00 PM",
      });
    },
  });

  const handleChooseFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event?.target?.files?.[0] || null;
    formik.setFieldValue("file", file);
  };

  // Drawing signature functions
  const startDrawing = (e: React.MouseEvent) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2;
    ctx.strokeStyle = signatureColor;
    ctx.lineCap = 'round';
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    // Convert canvas to data URL for signature
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL();
      setDrawnSignature(dataURL);
    }
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setDrawnSignature(null);
  };

  const createTextSignature = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    
    canvas.width = 300;
    canvas.height = 100;
    
    // Set font style based on signature style
    let fontFamily = 'Arial';
    switch (signatureStyle) {
      case 'cursive':
        fontFamily = 'Brush Script MT, cursive';
        break;
      case 'formal':
        fontFamily = 'Times New Roman, serif';
        break;
      case 'modern':
        fontFamily = 'Arial, sans-serif';
        break;
      default:
        fontFamily = 'Arial, sans-serif';
    }
    
    ctx.font = `${signatureSize}px ${fontFamily}`;
    ctx.fillStyle = signatureColor;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    
    // Draw the signature text
    ctx.fillText(signatureText, 10, 50);
    
    return canvas.toDataURL();
  };

  const handleAddSignatureToThePosition = () => {
    let signatureData = null;
    
    if (activeTab === 'draw' && drawnSignature) {
      signatureData = drawnSignature;
    } else if (activeTab === 'text' && signatureText) {
      signatureData = createTextSignature();
    } else if (activeTab === 'digital' && readySignature.isReady) {
      signatureData = pkiExample;
    }
    
    if (signatureData) {
      onAddSignatureToDocument(positions, signatureData);
      handleClose();
    }
  };

  return (
    <div>
      <Header className="mb-4">
        <Text weight="semibold">{translation.use_digital_id}</Text>
        <Text muted>{translation.import_digital_id_message}</Text>
      </Header>

      <Tabs activeKey={activeTab} onSelect={(key) => setActiveTab(key as string)}>
        <Tabs.Tab eventKey="digital" title="Digital Certificate">
          <form>
            <Input
              inputType="normal"
              name="file"
              onChange={(e) => handleChooseFile(e)}
              type="file"
              error={
                formik.touched.file && formik.errors.file
                  ? formik.errors.file
                  : undefined
              }
              label={translation.digital_file}
            />
            <Input
              leftIcon="lock"
              value={formik.values.password}
              name="password"
              onChange={(e) => formik.setFieldValue("password", e)}
              type="password"
              error={
                formik.touched.password && formik.errors.password
                  ? formik.errors.password
                  : undefined
              }
              label={translation.digital_file_password}
              placeholder={translation.digital_file_password_placeholder}
            />
            {readySignature && readySignature.isReady && (
              <div>
                <div>
                  <Radio
                    value={isConfirmed}
                    onChange={() => setIsConfirmed(isConfirmed ? false : true)}
                    content={
                      <>
                        <Text>{readySignature.name}</Text>
                        <Text muted>{readySignature.issuedBy}</Text>
                        <Text muted>{readySignature.expires}</Text>
                      </>
                    }
                  />
                </div>
                {isConfirmed && (
                  <>
                    <hr />
                    <Stack
                      style={{
                        padding: "1rem 3rem",
                        margin: "1rem",
                        border: "1px solid black",
                      }}
                    >
                      <StackItem grow={1}>
                        <div>
                          <Heading level={5}>Your common name here</Heading>
                        </div>
                      </StackItem>
                      <StackItem>
                        <Text>
                          {signatureInclude.includes("name") &&
                            "Digitally Signed by"}{" "}
                          <br />
                          {signatureInclude.includes("reason") &&
                            " Your common name here"}
                          <br />
                          {signatureInclude.includes("date") &&
                            moment().format("YYYY-MM-DD HH:MM")}
                        </Text>
                      </StackItem>
                    </Stack>
                    <hr />
                    <div>
                      <Text weight="semibold">{translation.include_text}</Text>
                      <Checkbox
                        checked={signatureInclude.includes("name")}
                        onChange={() => {
                          if (signatureInclude.includes("name")) {
                            setSignatureInclude(
                              signatureInclude.filter((item) => item !== "name")
                            );
                          } else {
                            setSignatureInclude([...signatureInclude, "name"]);
                          }
                        }}
                      >
                        {translation.name}
                      </Checkbox>
                      <br />
                      <Checkbox
                        checked={signatureInclude.includes("date")}
                        onChange={() => {
                          if (signatureInclude.includes("date")) {
                            setSignatureInclude(
                              signatureInclude.filter((item) => item !== "date")
                            );
                          } else {
                            setSignatureInclude([...signatureInclude, "date"]);
                          }
                        }}
                      >
                        {translation.date}
                      </Checkbox>
                      <br />
                      <Checkbox
                        checked={signatureInclude.includes("reason")}
                        onChange={() => {
                          if (signatureInclude.includes("reason")) {
                            setSignatureInclude(
                              signatureInclude.filter((item) => item !== "reason")
                            );
                          } else {
                            setSignatureInclude([...signatureInclude, "reason"]);
                          }
                        }}
                      >
                        {translation.reason}
                      </Checkbox>
                      <br />
                    </div>
                  </>
                )}
              </div>
            )}
          </form>
        </Tabs.Tab>

        <Tabs.Tab eventKey="draw" title="Draw Signature">
          <Panel bordered style={{ marginBottom: '16px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Text weight="semibold">Draw your signature</Text>
              <Text muted>Use your mouse to draw your signature below</Text>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <label>Signature Color:</label>
              <input
                type="color"
                value={signatureColor}
                onChange={(e) => setSignatureColor(e.target.value)}
                style={{ marginLeft: '8px' }}
              />
            </div>
            
            <canvas
              ref={canvasRef}
              width={400}
              height={150}
              style={{
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'crosshair',
                backgroundColor: '#fff'
              }}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
            />
            
            <div style={{ marginTop: '8px' }}>
              <Button
                text="Clear"
                onClick={clearDrawing}
                appearance="default"
                size="sm"
              />
            </div>
            
            {drawnSignature && (
              <div style={{ marginTop: '16px' }}>
                <Text weight="semibold">Preview:</Text>
                <img 
                  src={drawnSignature} 
                  alt="Signature Preview" 
                  style={{ 
                    border: '1px solid #ccc', 
                    borderRadius: '4px',
                    marginTop: '8px',
                    maxWidth: '200px'
                  }} 
                />
              </div>
            )}
          </Panel>
        </Tabs.Tab>

        <Tabs.Tab eventKey="text" title="Text Signature">
          <Panel bordered style={{ marginBottom: '16px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Text weight="semibold">Create text signature</Text>
              <Text muted>Enter your name to create a text-based signature</Text>
            </div>
            
            <Input
              name="signatureText"
              value={signatureText}
              onChange={(value) => setSignatureText(value)}
              placeholder="Enter your name"
              label="Signature Text"
            />
            
            <div style={{ marginBottom: '16px' }}>
              <label>Font Style:</label>
              <select
                value={signatureStyle}
                onChange={(e) => setSignatureStyle(e.target.value)}
                style={{ marginLeft: '8px', padding: '4px 8px' }}
              >
                <option value="cursive">Cursive</option>
                <option value="formal">Formal</option>
                <option value="modern">Modern</option>
              </select>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <label>Font Size:</label>
              <input
                type="range"
                min="16"
                max="48"
                value={signatureSize}
                onChange={(e) => setSignatureSize(Number(e.target.value))}
                style={{ marginLeft: '8px', width: '100px' }}
              />
              <span style={{ marginLeft: '8px' }}>{signatureSize}px</span>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <label>Color:</label>
              <input
                type="color"
                value={signatureColor}
                onChange={(e) => setSignatureColor(e.target.value)}
                style={{ marginLeft: '8px' }}
              />
            </div>
            
            {signatureText && (
              <div style={{ marginTop: '16px' }}>
                <Text weight="semibold">Preview:</Text>
                <div style={{ 
                  border: '1px solid #ccc', 
                  borderRadius: '4px',
                  padding: '16px',
                  marginTop: '8px',
                  backgroundColor: '#fff',
                  minHeight: '60px',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <span style={{
                    fontFamily: signatureStyle === 'cursive' ? 'Brush Script MT, cursive' : 
                               signatureStyle === 'formal' ? 'Times New Roman, serif' : 'Arial, sans-serif',
                    fontSize: `${signatureSize}px`,
                    color: signatureColor
                  }}>
                    {signatureText}
                  </span>
                </div>
              </div>
            )}
          </Panel>
        </Tabs.Tab>
      </Tabs>

      <Modal.Footer>
        <Button
          text={translation.cancel}
          onClick={handleClose}
          appearance="default"
        />
        {activeTab === 'digital' && !isConfirmed && readySignature.isReady && (
          <Button
            text={translation.proceed}
            onClick={formik.handleSubmit}
            disabled={!formik.values.file || !formik.values.password}
          />
        )}
        {((activeTab === 'digital' && isConfirmed) || 
          (activeTab === 'draw' && drawnSignature) || 
          (activeTab === 'text' && signatureText)) && (
          <Button
            text={translation.sign_document}
            onClick={handleAddSignatureToThePosition}
            appearance="primary"
            color="blue"
          />
        )}
      </Modal.Footer>
    </div>
  );
};

export default AddSignature;
