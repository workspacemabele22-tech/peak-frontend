import api from './api';

export interface MemberRegistrationData {
  phone_number: string;
  date_of_birth: string;
  gender: string;
  address: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
}

export interface PaymentData {
  phone_number: string;
  amount: number;
}

export const memberRegistrationService = {
  async getMemberByToken(token: string) {
    const response = await api.get(`/member/${token}`);
    return response.data;
  },

  async initiatePayment(token: string, paymentData: PaymentData) {
    const response = await api.post(`/member/${token}/payment`, paymentData);
    return response.data;
  },

  async completeRegistration(token: string, registrationData: MemberRegistrationData) {
    const response = await api.post(`/member/${token}/complete`, registrationData);
    return response.data;
  }
};