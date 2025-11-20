import { Checkbox, Form, type CheckboxProps, type CheckboxRef } from 'antd'
import {
  useController,
  type FieldValues,
  type UseControllerProps,
} from 'react-hook-form'
import { forwardRef } from 'react'
import type { CustomFormItemProps, ErrorProps } from './types'
import { isObjectType } from '../utils/functions'

type LookFormCheckboxProps = CheckboxProps & CustomFormItemProps

const LookFormCheckbox = forwardRef<CheckboxRef, LookFormCheckboxProps>(
  (props, ref) => {
    const {
      hasFeedback,
      help,
      label,
      labelAlign,
      labelCol,
      required,
      tooltip,
      validateStatus,
      noStyle,
      formItemClassName,
      ...restProps
    } = props

    const formItemProps = {
      hasFeedback,
      help,
      label,
      labelAlign,
      labelCol,
      required,
      tooltip,
      validateStatus,
      noStyle,
      className: formItemClassName,
    }
    return (
      <Form.Item {...formItemProps}>
        <Checkbox ref={ref} {...restProps} />
      </Form.Item>
    )
  },
)

type LookHookFormCheckboxProps<T extends FieldValues> = LookFormCheckboxProps &
  UseControllerProps<T> &
  Required<Pick<UseControllerProps<T>, 'control'>>

const LookHookFormCheckbox = <T extends FieldValues>(
  props: LookHookFormCheckboxProps<T>,
) => {
  const {
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    validateStatus,
    help,
    ...inputProps
  } = props
  const { field, fieldState } = useController<T>({
    name,
    control,
    defaultValue,
    rules,
    shouldUnregister,
  })
  let errorProps: ErrorProps = {}
  if (fieldState.error) {
    errorProps = {
      error: fieldState.error.message,
      status: 'error',
    }
  }
  const otherValidateProps: CustomFormItemProps = errorProps.error
    ? {
        validateStatus: 'error',
        help: errorProps.error,
      }
    : {
        validateStatus,
        help,
      }

  return (
    <LookFormCheckbox
      {...field}
      {...inputProps}
      {...otherValidateProps}
      checked={field.value}
      status={errorProps.status}
      onChange={(...args) => {
        field.onChange(...args)
        if (inputProps.onChange) inputProps.onChange(...args)
      }}
    />
  )
}

type LookCheckboxProps<T extends FieldValues> = {
  isHookForm?: boolean
} & (
  | ({ isHookForm?: false } & CheckboxProps)
  | ({ isHookForm?: true } & LookHookFormCheckboxProps<T>)
)

const LookCheckbox = <T extends FieldValues>(props: LookCheckboxProps<T>) => {
  const { isHookForm = false, ...checkboxProps } = props
  // Checking Type if isHookForm true then control prop became mandatory
  if (
    isObjectType<LookHookFormCheckboxProps<T>, CheckboxProps>(
      checkboxProps,
      !!isHookForm,
    )
  ) {
    return <LookHookFormCheckbox {...checkboxProps} />
  }

  return <LookFormCheckbox {...checkboxProps} />
}

export default LookCheckbox
