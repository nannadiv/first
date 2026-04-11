/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const BackendDataContext = createContext(null);

export function BackendDataProvider({ children }) {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [servicesStatus, setServicesStatus] = useState('idle');
  const [servicesError, setServicesError] = useState('');
  const [serviceDetails, setServiceDetails] = useState({});
  const [serviceStatusById, setServiceStatusById] = useState({});
  const [serviceErrorById, setServiceErrorById] = useState({});
  const [lastApplication, setLastApplication] = useState(null);
  const [applicationStatus, setApplicationStatus] = useState('idle');
  const [applicationFeedback, setApplicationFeedback] = useState('');

  const fetchServices = useCallback(async (filters = {}) => {
    const { category = 'All', search = '' } = filters;

    setServicesStatus('loading');
    setServicesError('');

    const params = new URLSearchParams();
    if (category !== 'All') {
      params.set('category', category);
    }
    if (search.trim()) {
      params.set('search', search.trim());
    }

    try {
      const query = params.toString();
      const response = await fetch(`/api/services${query ? `?${query}` : ''}`);
      if (!response.ok) {
        throw new Error('Ntitwashoboye kubona serivisi.');
      }

      const data = await response.json();
      setServices(data.services);
      setCategories(data.categories);
      setServicesStatus('success');

      return data;
    } catch (error) {
      setServicesStatus('error');
      setServicesError(error.message);
      throw error;
    }
  }, []);

  const fetchServiceById = useCallback(async (serviceId) => {
    setServiceStatusById((current) => ({
      ...current,
      [serviceId]: 'loading',
    }));
    setServiceErrorById((current) => ({
      ...current,
      [serviceId]: '',
    }));

    try {
      const response = await fetch(`/api/services/${serviceId}`);
      if (!response.ok) {
        throw new Error('Serivisi ntibonetse.');
      }

      const data = await response.json();
      setServiceDetails((current) => ({
        ...current,
        [serviceId]: data.service,
      }));
      setServiceStatusById((current) => ({
        ...current,
        [serviceId]: 'success',
      }));

      return data.service;
    } catch (error) {
      setServiceStatusById((current) => ({
        ...current,
        [serviceId]: 'error',
      }));
      setServiceErrorById((current) => ({
        ...current,
        [serviceId]: error.message,
      }));
      throw error;
    }
  }, []);

  const submitApplication = useCallback(async (payload) => {
    setApplicationStatus('submitting');
    setApplicationFeedback('');

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Hari ikibazo cyo kohereza dosiye.');
      }

      setLastApplication(data.application);
      setApplicationStatus('success');
      setApplicationFeedback(data.message);

      return data;
    } catch (error) {
      setApplicationStatus('error');
      setApplicationFeedback(error.message);
      throw error;
    }
  }, []);

  const value = useMemo(
    () => ({
      services,
      categories,
      servicesStatus,
      servicesError,
      serviceDetails,
      serviceStatusById,
      serviceErrorById,
      lastApplication,
      applicationStatus,
      applicationFeedback,
      fetchServices,
      fetchServiceById,
      submitApplication,
    }),
    [
      services,
      categories,
      servicesStatus,
      servicesError,
      serviceDetails,
      serviceStatusById,
      serviceErrorById,
      lastApplication,
      applicationStatus,
      applicationFeedback,
      fetchServices,
      fetchServiceById,
      submitApplication,
    ]
  );

  return <BackendDataContext.Provider value={value}>{children}</BackendDataContext.Provider>;
}

export function useBackendData() {
  const context = useContext(BackendDataContext);

  if (!context) {
    throw new Error('useBackendData must be used within a BackendDataProvider.');
  }

  return context;
}
