import { useForm } from 'react-hook-form'
import './App.css'
import {
  LookButton,
  LookInput,
  LookCheckbox,
  LookSelect,
  LookForm,
  LookModalFooter,
} from './ui'
import { Space, Card, Typography, Divider } from 'antd'

const { Title, Text } = Typography

interface FormData {
  name: string
  email: string
  phone: string
  age: number
  country: string
  terms: boolean
}

function App() {
  const { control, handleSubmit } = useForm<FormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      age: 0,
      country: '',
      terms: false,
    },
  })

  const onSubmit = (data: FormData) => {
    console.log('Form data:', data)
    alert(JSON.stringify(data, null, 2))
  }

  const countries = [
    { label: 'United States', value: 'us' },
    { label: 'Canada', value: 'ca' },
    { label: 'United Kingdom', value: 'uk' },
    { label: 'India', value: 'in' },
    { label: 'Australia', value: 'au' },
  ]

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <Title level={2}>Lookfinity UI Component Library</Title>
      <Text type="secondary">Testing all UI components</Text>

      <Divider />

      {/* Buttons Section */}
      <Card title="Buttons" style={{ marginBottom: 24 }}>
        <Space wrap>
          <LookButton label="Primary Button" type="primary" />
          <LookButton label="Default Button" type="default" />
          <LookButton label="Dashed Button" type="dashed" />
          <LookButton label="Link Button" type="link" />
          <LookButton label="Text Button" type="text" />
          <LookButton label="Disabled Button" type="primary" disabled />
          <LookButton label="Loading Button" type="primary" loading />
        </Space>
      </Card>

      {/* Form Section */}
      <Card title="Form Components" style={{ marginBottom: 24 }}>
        <LookForm onSubmit={handleSubmit(onSubmit)}>
          <LookInput<FormData>
            isHookForm
            control={control}
            name="name"
            label="Name"
            placeholder="Enter your name"
            required
            rules={{ required: 'Name is required' }}
          />

          <LookInput<FormData>
            isHookForm
            control={control}
            name="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            required
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            }}
          />

          <LookInput<FormData>
            isHookForm
            control={control}
            name="phone"
            type="phone"
            label="Phone"
            placeholder="Enter phone number"
          />

          <LookInput<FormData>
            isHookForm
            control={control}
            name="age"
            type="number"
            label="Age"
            placeholder="Enter your age"
            style={{ width: '100%' }}
          />

          <LookSelect<string, FormData>
            isHookForm
            control={control}
            name="country"
            label="Country"
            placeholder="Select your country"
            options={countries}
            searchable
          />

          <LookCheckbox<FormData>
            isHookForm
            control={control}
            name="terms"
            label="I agree to terms and conditions"
          >
            I agree to terms and conditions
          </LookCheckbox>

          <LookModalFooter
            defaultButtons
            okButtonProps={{ label: 'Submit' }}
            cancelButtonProps={{ label: 'Reset', onClick: () => {} }}
          />
        </LookForm>
      </Card>

      {/* Standalone Inputs */}
      <Card title="Standalone Components" style={{ marginBottom: 24 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <LookInput
            label="Standalone Text Input"
            placeholder="This is a standalone input"
          />

          <LookInput
            type="password"
            label="Password Input"
            placeholder="Enter password"
          />

          <LookInput
            type="textarea"
            label="Textarea"
            placeholder="Enter multiple lines"
            rows={4}
          />

          <LookSelect
            label="Standalone Select"
            placeholder="Select an option"
            options={countries}
            style={{ width: '100%' }}
          />

          <LookCheckbox>Standalone checkbox</LookCheckbox>
        </Space>
      </Card>
    </div>
  )
}

export default App
