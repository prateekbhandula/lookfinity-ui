import { Flex, Space } from 'antd'
import cx from 'classnames'
import type { ReactNode } from 'react'
import type { ILookButtonProps } from './LookButton'
import LookButton from './LookButton'

interface LookModalFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  defaultButtons?: boolean
  okButtonProps?: ILookButtonProps
  cancelButtonProps?: ILookButtonProps
  removeFooterStyle?: boolean
  removePaddingBottom?: boolean
  leftJsx?: ReactNode
}
// ! This is used for Forms present in the Modals
const LookModalFooter = (props: LookModalFooterProps) => {
  const {
    children,
    defaultButtons,
    okButtonProps = {},
    cancelButtonProps = {},
    removeFooterStyle,
    removePaddingBottom,
    className,
    leftJsx,
    ...restProps
  } = props
  if (defaultButtons) {
    return (
      <div
        className={cx(
          {
            'look-modal-custom-footer': !removeFooterStyle,
          },
          className,
        )}
        data-bottom-pad={removePaddingBottom || ''}
        {...restProps}
      >
        <Flex justify="space-between" align="center">
          {leftJsx || <div />}
          <Space>
            <LookButton
              label="Cancel"
              htmlType="button"
              type="default"
              {...cancelButtonProps}
            />
            <LookButton
              label="Update"
              htmlType="submit"
              type="primary"
              {...okButtonProps}
            />
          </Space>
        </Flex>
      </div>
    )
  }

  return (
    <div className={cx('look-modal-custom-footer', className)} {...restProps}>
      {children}
    </div>
  )
}
export type { LookModalFooterProps }
export default LookModalFooter
