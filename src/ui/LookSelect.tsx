import { CaretDownFilled } from '@ant-design/icons'
import { Form, Select, type SelectProps } from 'antd'
import { type BaseSelectRef } from 'rc-select/lib'
import {
  useController,
  type FieldValues,
  type UseControllerProps,
} from 'react-hook-form'

import {
  forwardRef,
  type JSXElementConstructor,
  type ReactElement,
} from 'react'
import type { CustomFormItemProps, ErrorProps } from './types'
import { isObjectType } from '../utils/functions'

type LookSelectGroupTypeString = {
  label: string
  value: string
}

type LookSelectOptionType = {
  label: string | React.ReactNode | undefined
  value: string | undefined
  [x: string]: any
}

type LookFormSelectProps<ValueType> = SelectProps<
  ValueType,
  LookSelectOptionType
> & {
  searchable?: boolean
  disableHookOnChange?: boolean
  customDropdownRenderOnTop?: any
} & CustomFormItemProps

// Wrapper Component for dropdown input
const LookFormSelect = forwardRef<BaseSelectRef, LookFormSelectProps<any>>(
  (props, ref) => {
    const {
      searchable = false,
      hasFeedback,
      help,
      label,
      labelAlign,
      labelCol,
      required,
      tooltip,
      validateStatus,
      noStyle,
      status,
      value,
      formItemClassName,
      customDropdownRenderOnTop,
      dropdownRender,
      ...selectProps
    } = props

    let searchProps: SelectProps<any, LookSelectOptionType> = {}
    if (searchable) {
      // Filter `option.label` or `option.value` match the user type `input`
      // Allow filterOption override via selectProps
      searchProps = {
        showSearch: true,
        filterOption:
          selectProps.filterOption !== undefined
            ? selectProps.filterOption
            : (input: string, option?: LookSelectOptionType) => {
                const inputLower = input.toLowerCase()
                const labelMatch =
                  typeof option?.label === 'string' &&
                  (option?.label ?? '').toLowerCase().includes(inputLower)
                const valueMatch =
                  typeof option?.value === 'string' &&
                  (option?.value ?? '').toLowerCase().includes(inputLower)
                return labelMatch || valueMatch
              },
      }
    }

    const formItemProps = {
      hasFeedback,
      label,
      labelAlign,
      labelCol,
      tooltip,
      help,
      validateStatus,
      status,
      noStyle,
      className: formItemClassName,
    }

    const renderDropdown = (
      menu: ReactElement<any, string | JSXElementConstructor<any>>,
    ) => {
      // If custom dropdownRender is provided, use it
      if (dropdownRender) {
        return dropdownRender(menu)
      }

      // Otherwise, handle customDropdownRenderOnTop
      if (!customDropdownRenderOnTop) {
        return menu
      }

      return (
        <div>
          {customDropdownRenderOnTop}
          {menu}
        </div>
      )
    }

    return (
      <Form.Item {...formItemProps}>
        <Select
          ref={ref}
          suffixIcon={
            selectProps.loading ? undefined : (
              <CaretDownFilled className="pointer-events-none" />
            )
          }
          {...searchProps}
          {...selectProps}
          value={value || undefined}
          dropdownRender={renderDropdown}
        />
      </Form.Item>
    )
  },
)

type LookHookFormSelectProps<
  ValueType,
  T extends FieldValues,
> = LookFormSelectProps<ValueType> &
  UseControllerProps<T> &
  Required<Pick<UseControllerProps<T>, 'control'>>

// Wrapper Component for dropdown input using react-hook-form
const LookHookFormSelect = <ValueType, T extends FieldValues>(
  props: LookHookFormSelectProps<ValueType, T>,
) => {
  const {
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    validateStatus,
    help,
    disableHookOnChange,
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
    if (Array.isArray(fieldState.error)) {
      const idx = fieldState.error.findIndex((e) => !!e)
      errorProps = {
        error: fieldState.error[idx].message,
        status: 'error',
      }
    } else {
      errorProps = {
        error: fieldState.error.message,
        status: 'error',
      }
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
    <LookFormSelect
      {...inputProps}
      {...field}
      {...otherValidateProps}
      value={field.value || undefined}
      onChange={(...args) => {
        // disable default hook form change
        if (!disableHookOnChange) {
          field.onChange(...args)
        }
        if (inputProps.onChange) inputProps.onChange(...args)
      }}
      status={errorProps.status}
    />
  )
}

type LookSelectProps<ValueType, FieldValuesType extends FieldValues> = {
  isHookForm?: boolean
} & (
  | ({ isHookForm?: false } & LookFormSelectProps<ValueType>)
  | ({ isHookForm: true } & LookHookFormSelectProps<ValueType, FieldValuesType>)
)

const LookSelect = <ValueType, FieldValuesType extends FieldValues>(
  props: LookSelectProps<ValueType, FieldValuesType>,
) => {
  const { isHookForm = false, ...selectProps } = props
  // Checking Type if isHookForm true then control prop became mandatory
  if (
    isObjectType<
      LookHookFormSelectProps<ValueType, FieldValuesType>,
      LookFormSelectProps<ValueType>
    >(selectProps, isHookForm)
  ) {
    return <LookHookFormSelect {...selectProps} />
  }
  return <LookFormSelect {...selectProps} />
}

export type { LookSelectOptionType, LookSelectGroupTypeString }
export default LookSelect
