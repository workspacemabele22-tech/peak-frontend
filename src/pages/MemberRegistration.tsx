import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { memberRegistrationService } from '../services/memberRegistrationService';
import { ErrorHandler } from '../utils/errorHandler';
import peakLogo from '../assets/peaklogo.jpg';

interface MemberRegistrationData {
  phone_number: string;
  date_of_birth: string;
  gender: string;
  address: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
}

interface PaymentData {
  phone_number: string;
  amount: number;
}

const MemberRegistration: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState<'info' | 'payment' | 'registration' | 'complete'>('info');
  const [error, setError] = useState('');
  
  const [paymentData, setPaymentData] = useState<PaymentData>({
    phone_number: '',
    amount: 1000
  });
  
  const [registrationData, setRegistrationData] = useState<MemberRegistrationData>({
    phone_number: '',
    date_of_birth: '',
    gender: '',
    address: '',
    emergency_contact_name: '',
    emergency_contact_phone: ''
  });

  useEffect(() => {
    if (token) {
      fetchMemberInfo();
    }
  }, [token]);

  const fetchMemberInfo = async () => {
    try {
      const memberData = await memberRegistrationService.getMemberByToken(token!);
      setMember(memberData);
    } catch (err) {
      setError(ErrorHandler.handle(err).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await memberRegistrationService.initiatePayment(token!, paymentData);
      setStep('registration');
    } catch (err) {
      setError(ErrorHandler.handle(err).message);
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await memberRegistrationService.completeRegistration(token!, registrationData);
      setStep('complete');
    } catch (err) {
      setError(ErrorHandler.handle(err).message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error && !member) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white shadow rounded-lg p-6">
          <div className="text-center">
            <img src={peakLogo} alt="Peak Logo" className="h-16 w-16 rounded-lg mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Error</h2>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <img src={peakLogo} alt="Peak Logo" className="h-16 w-16 rounded-lg mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold text-gray-900">Member Registration</h2>
          <p className="mt-2 text-sm text-gray-600">Welcome, {member?.name}</p>
        </div>

        {step === 'info' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Registration Information</h3>
            <div className="space-y-3">
              <p><strong>Name:</strong> {member?.name}</p>
              <p><strong>Email:</strong> {member?.email}</p>
              <p className="text-sm text-gray-600">
                To complete your registration, you'll need to make a payment and provide additional information.
              </p>
            </div>
            <button
              onClick={() => setStep('payment')}
              className="w-full mt-6 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
            >
              Continue to Payment
            </button>
          </div>
        )}

        {step === 'payment' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Payment Information</h3>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={paymentData.phone_number}
                  onChange={(e) => setPaymentData({ ...paymentData, phone_number: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="254712345678"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount (KES)</label>
                <input
                  type="number"
                  required
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({ ...paymentData, amount: parseInt(e.target.value) })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
              >
                Initiate M-Pesa Payment
              </button>
            </form>
          </div>
        )}

        {step === 'registration' && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium mb-4">Complete Registration</h3>
            <form onSubmit={handleRegistration} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={registrationData.phone_number}
                  onChange={(e) => setRegistrationData({ ...registrationData, phone_number: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={registrationData.date_of_birth}
                  onChange={(e) => setRegistrationData({ ...registrationData, date_of_birth: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Gender</label>
                <select
                  required
                  value={registrationData.gender}
                  onChange={(e) => setRegistrationData({ ...registrationData, gender: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <textarea
                  required
                  value={registrationData.address}
                  onChange={(e) => setRegistrationData({ ...registrationData, address: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Emergency Contact Name</label>
                <input
                  type="text"
                  required
                  value={registrationData.emergency_contact_name}
                  onChange={(e) => setRegistrationData({ ...registrationData, emergency_contact_name: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Emergency Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={registrationData.emergency_contact_phone}
                  onChange={(e) => setRegistrationData({ ...registrationData, emergency_contact_phone: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
              >
                Complete Registration
              </button>
            </form>
          </div>
        )}

        {step === 'complete' && (
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <div className="text-green-600 text-6xl mb-4">✓</div>
            <h3 className="text-lg font-medium mb-2">Registration Complete!</h3>
            <p className="text-gray-600">
              Thank you for completing your registration. You will receive further instructions via email.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberRegistration;