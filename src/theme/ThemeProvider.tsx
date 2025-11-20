import { ConfigProvider, theme, type ThemeConfig } from 'antd'
import { useEffect, useState, type FC, type ReactNode } from 'react'
import { setTwoToneColor } from '@ant-design/icons'
// import { useAppSelector } from 'stores'
import {
  COLOR_THEME,
  darkThemeColors,
  lightThemeColors,
} from '../utils/constants/types'

type Props = {
  children: ReactNode
}

const ThemeProvider: FC<Props> = ({ children }: Props) => {
  // TODO: we can set the global primary color to all of the two tone icons according to the design.
  setTwoToneColor('#dfdfdf')

  const [isDarkTheme, _setIsDarkTheme] = useState(true)

  // const isDarkTheme = useAppSelector(
  //   (state) => state?.generalSettings?.isDarkTheme,
  // )

  useEffect(() => {
    const theme = isDarkTheme ? COLOR_THEME?.DARK : COLOR_THEME?.LIGHT
    document.body.setAttribute('data-theme', theme)
  }, [isDarkTheme])

  // Merge the light and dark theme colors
  const getColors = isDarkTheme
    ? { ...lightThemeColors, ...darkThemeColors } // Dark theme overrides light theme
    : { ...lightThemeColors } // Default to light theme

  // Extract the colors from the selected theme
  const {
    primaryColor,
    primaryColorLight,
    grey2,
    grey3,
    segmentedBg,
    borderColor,
    black,
    textPrimary,
    linkColor,
    linkActive,
    linkHover,
    disabled,
    darkgreen,
    darkgreen2,
    railBg,
    white,
    tertiary,
    secondary,
    tableRowSelectedHeaderBg,
    inputShadow,
    layoutBg,
    lightBg,
    borderColor2,
    textDisabled,
    modalBg,
    trackBg,
    white85,
    errorBg,
    errorBorder,
    successBg,
    successBorder,
    warningBg,
    warningBorder,
    infoBg,
    CellRangeBg,
    collapseBg,
  } = getColors as typeof lightThemeColors & typeof darkThemeColors

  // TODO: there are the temporary setup for how to set the global tokens using ThemeProvider
  const sharedComponentLevelConfig: ThemeConfig = {
    components: {
      Card: {
        headerFontSize: 16,
      },
      Tag: {
        colorPrimary: primaryColor,
        colorTextLightSolid: white,
      },
      Button: {
        primaryColor: white,
        controlHeightSM: 22,
        contentFontSizeSM: 12,
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryColorLight,
        colorPrimaryActive: primaryColorLight,
        colorTextLightSolid: black,
        colorLinkActive: linkActive,
        colorLink: linkColor,
        colorLinkHover: linkHover,
        defaultHoverBorderColor: black,
        defaultActiveBorderColor: black,
        defaultHoverColor: black,
        defaultActiveColor: black,
        boxShadow: 'none',
        boxShadowSecondary: 'none',
      },
      Typography: {
        titleMarginBottom: 0,
        titleMarginTop: 0,
        colorText: grey2,
      },
      Form: {
        itemMarginBottom: 0,
      },
      Steps: {
        colorPrimary: black,
        colorPrimaryActive: black,
        colorPrimaryBorder: black,
      },
      Upload: {
        colorPrimaryBorder: black,
        colorPrimaryHover: black,
      },
      Tabs: {
        itemSelectedColor: black,
        colorPrimary: black,
        colorPrimaryHover: black,
        inkBarColor: black,
        itemHoverColor: black,
        itemActiveColor: black,
      },
      Pagination: {
        colorPrimary: textPrimary,
        colorPrimaryHover: textPrimary,
        colorBorder: textPrimary,
        colorPrimaryBorder: textPrimary,
      },
      Input: {
        colorPrimary: primaryColor,
        activeBorderColor: black,
        hoverBorderColor: black,
        activeShadow: inputShadow,
      },
      Checkbox: {
        colorPrimary: black,
        colorPrimaryHover: black,
        colorPrimaryBorder: black,
      },
      Segmented: {
        trackBg: segmentedBg,
      },
      Divider: {
        colorSplit: borderColor,
      },
      Select: {
        colorPrimary: black,
        colorPrimaryHover: black,
        optionSelectedBg: disabled,
      },
      Switch: {
        colorPrimary: black,
        colorPrimaryHover: grey2,
        handleShadow: black,
      },
      Radio: {
        colorPrimary: black,
        colorPrimaryHover: grey2,
      },
      Table: {
        rowSelectedBg: tableRowSelectedHeaderBg,
        cellPaddingBlock: 10,
        cellPaddingBlockMD: 6,
        cellPaddingBlockSM: 2,
      },
      DatePicker: {
        activeBorderColor: primaryColor,
        hoverBorderColor: primaryColor,
        colorPrimaryBorder: black,
        cellHoverBg: disabled,
        cellRangeBorderColor: disabled,
        colorTextLightSolid: disabled,
        hoverBg: disabled,
        colorPrimary: black,
        colorText: black,
        cellActiveWithRangeBg: borderColor,
      },
      Spin: {
        colorPrimary: black,
      },
      Slider: {
        colorPrimaryBorder: darkgreen,
        colorPrimaryBorderHover: darkgreen,
        handleActiveColor: darkgreen,
        handleActiveOutlineColor: darkgreen2,
      },
      InputNumber: {
        activeBorderColor: black,
        handleHoverColor: black,
        colorWarningBorderHover: black,
        hoverBorderColor: black,
      },
      Alert: {
        // error
        colorError: textPrimary,
        colorErrorBg: errorBg,
        colorErrorBorder: errorBorder,
        // success
        colorSuccess: textPrimary,
        colorSuccessBg: successBg,
        colorSuccessBorder: successBorder,
        // info
        colorInfo: textPrimary,
        colorInfoBg: infoBg,
        colorInfoBorder: primaryColor,
        // warning
        colorWarning: textPrimary,
        colorWarningBg: warningBg,
        colorWarningBorder: warningBorder,
      },
      Timeline: {
        colorPrimary: black,
      },
    },
  }

  const { components, ...restSharedConfigs } = sharedComponentLevelConfig

  /**
   * TODO: need to find an optimised way to not hardcode these color hexCodes
   * Solution: Will pick theme variables from :root
   */
  const defaultThemeAppLevelTokens: ThemeConfig = {
    token: {
      colorPrimary: primaryColor,
      colorBgLayout: white,
      colorTextDescription: tertiary,
      colorTextSecondary: secondary,
      colorBgContainerDisabled: grey3,
      colorLink: linkColor,
      colorLinkActive: linkActive,
      colorLinkHover: linkHover,
      controlItemBgActiveHover: black,
      fontFamily: `"Inter", Roboto, "Helvetica Neue"`,
    },

    components: {
      Layout: {
        siderBg: layoutBg,
      },
      Menu: {
        darkItemSelectedBg: primaryColor,
        darkItemSelectedColor: black,
        darkItemHoverBg: primaryColor,
        darkItemHoverColor: black,
        darkItemBg: layoutBg,
        darkSubMenuItemBg: layoutBg,
        darkPopupBg: layoutBg,
        subMenuItemBg: lightBg,
      },
      Segmented: {
        trackBg: segmentedBg,
      },
      ...components,
    },
    algorithm: theme.defaultAlgorithm,
    ...restSharedConfigs,
  }

  const darkThemeAppLevelTokens: ThemeConfig = {
    token: {
      ...defaultThemeAppLevelTokens.token,
      colorBgLayout: layoutBg,
      colorTextDisabled: textDisabled,
    },
    components: {
      Layout: {
        bodyBg: layoutBg,
      },
      Tabs: {
        colorPrimary: primaryColor,
        itemHoverColor: primaryColor,
      },
      Switch: {
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryColor,
        handleShadow: primaryColorLight,
      },
      Pagination: {
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryColor,
        colorBorder: primaryColor,
        colorPrimaryBorder: primaryColor,
        itemActiveBg: 'transparent',
      },
      Button: {
        defaultBorderColor: borderColor2,
        defaultBg: 'transparent',
        defaultHoverBg: 'transparent',
        colorBgContainer: 'transparent',
        defaultHoverBorderColor: tertiary,
        defaultHoverColor: white,
      },
      Input: {
        colorBgContainer: 'transparent',
      },
      InputNumber: {
        colorBgContainer: 'transparent',
      },
      Select: {
        colorBgContainer: 'transparent',
      },
      Modal: {
        contentBg: modalBg,
        headerBg: modalBg,
        colorText: white,
      },
      Menu: {
        itemBg: 'transparent',
      },
      Segmented: {
        trackBg,
        itemColor: white,
        itemHoverBg: trackBg,
      },
      DatePicker: {
        colorBgContainer: 'transparent',
        cellActiveWithRangeBg: CellRangeBg,
      },
      Card: {
        colorBgContainer: 'transparent',
      },
      Alert: {
        // error
        colorError: white85,
        colorErrorBg: errorBg,
        colorErrorBorder: errorBorder,
        // success
        colorSuccess: white85,
        colorSuccessBg: successBg,
        colorSuccessBorder: successBorder,
        // info
        colorInfo: white85,
        colorInfoBg: infoBg,
        colorInfoBorder: primaryColor,
        // warning
        colorWarning: white85,
        colorWarningBg: warningBg,
        colorWarningBorder: warningBorder,
      },
      Slider: {
        railBg: railBg,
        railHoverBg: railBg,
        trackBg: darkgreen,
        trackHoverBg: darkgreen,
        handleColor: darkgreen,
        dotActiveBorderColor: darkgreen,
      },
      Checkbox: {
        colorBgContainer: 'transparent',
        colorPrimary: primaryColor,
        colorPrimaryHover: primaryColor,
        colorPrimaryBorder: primaryColor,
      },
      Radio: {
        colorBgContainer: 'transparent',
      },
      Collapse: {
        colorBgContainer: collapseBg,
      },
    },

    algorithm: theme.darkAlgorithm,
  }

  const appLevelTokens: ThemeConfig = isDarkTheme
    ? darkThemeAppLevelTokens
    : defaultThemeAppLevelTokens

  return <ConfigProvider theme={appLevelTokens}>{children}</ConfigProvider>
}

export default ThemeProvider
