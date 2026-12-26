import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const checkLoginStatusapi = createApi({
  reducerPath: 'checkLoginStatus',
  baseQuery: fetchBaseQuery({
    // The website passes these calls on to the Rails API (see public/_redirects)
    baseUrl: '/api',
  }),
  tagTypes: ['Session', 'Expenses'],
  endpoints: (builder) => ({
    userSession: builder.mutation({
      query(body) {
        return {
          url: 'sessions',
          method: 'POST',
          body,
        };
      },
      invalidatesTags: (result) => (result ? ['Session', 'Expenses'] : []),
    }),
    registerUser: builder.mutation({
      query(body) {
        return {
          url: 'registrations',
          method: 'POST',
          body,
        };
      },
      invalidatesTags: (result) => (result ? ['Session', 'Expenses'] : []),
    }),
    getLoginUserInfo: builder.query({
      query: () => 'logged_in',
      providesTags: ['Session'],
    }),
    logoutUser: builder.mutation({
      query() {
        return {
          url: 'logout',
          method: 'DELETE',
        };
      },
    }),
    getUserExpenses: builder.query({
      query: () => 'expenses',
      providesTags: ['Expenses'],
    }),
    postUserExpenses: builder.mutation({
      query(body) {
        return {
          url: 'expenses',
          method: 'POST',
          body,
        };
      },
      invalidatesTags: ['Expenses'],
    }),
    updateExpenses: builder.mutation({
      query(data) {
        const { id, ...body } = data;
        return {
          url: `expenses/${id}`,
          method: 'PUT',
          body,
        };
      },
      invalidatesTags: ['Expenses'],
    }),
    deleteExpense: builder.mutation({
      query(id) {
        return {
          url: `expenses/${id}`,
          method: 'DELETE',
        };
      },
      invalidatesTags: ['Expenses'],
    }),
  }),
});

// The messages from the server, or a general one when it can't be reached
export const errorMessages = (error) => (
  error?.data?.errors || ['The server could not be reached. Please try again.']
);

export const {
  useGetLoginUserInfoQuery,
  useLogoutUserMutation,
  useUserSessionMutation,
  useRegisterUserMutation,
  useGetUserExpensesQuery,
  usePostUserExpensesMutation,
  useUpdateExpensesMutation,
  useDeleteExpenseMutation,
} = checkLoginStatusapi;
