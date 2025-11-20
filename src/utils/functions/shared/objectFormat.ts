// import { ApolloError } from '@apollo/client'

const customConsole = (...args: any) => args // Done By Ankit for avoiding console errors

const isObjectType = <TrueType, FalseType>(
  _obj: TrueType | FalseType, // Rename or use an unused variable convention
  condition: boolean,
): _obj is TrueType => condition

// const getApolloErrorMessage = (error: ApolloError): string => {
//   if (
//     error.graphQLErrors[0].extensions?.response &&
//     typeof error.graphQLErrors[0].extensions.response === "object" &&
//     "body" in error.graphQLErrors[0].extensions.response &&
//     error.graphQLErrors[0].extensions.response.body &&
//     typeof error.graphQLErrors[0].extensions.response.body === "object" &&
//     "errors" in error.graphQLErrors[0].extensions.response.body &&
//     Array.isArray(error.graphQLErrors[0].extensions.response.body.errors)
//   ) {
//     return error.graphQLErrors[0].extensions.response.body.errors[0].message;
//   }
//   return "Something went wrong";
// };

// export { getApolloErrorMessage, customConsole, isObjectType }
export { customConsole, isObjectType }
