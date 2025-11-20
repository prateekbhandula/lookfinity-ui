import { Form, type FormProps } from 'antd'
import type { FormHTMLAttributes, ReactNode } from 'react'

type LookFormProps = Pick<FormProps, 'layout' | 'labelAlign'> &
  FormHTMLAttributes<HTMLFormElement> & {
    children: ReactNode
    wrapperClassName?: string
  } & {
    disabled?: boolean
  }

const LookForm = (props: LookFormProps) => {
  const {
    labelAlign,
    layout = 'vertical',
    children,
    wrapperClassName,
    disabled,
    ...formProps
  } = props
  return (
    <Form
      disabled={disabled}
      size="middle"
      component="div"
      layout={layout}
      labelAlign={labelAlign}
      className={wrapperClassName}
    >
      <form {...formProps}>{children}</form>
    </Form>
  )
}

export default LookForm
