// Jurnal hook for PKL Monitoring System
import { useState, useEffect } from 'react';
import type { Jurnal } from '@/types';
import { getJurnals, saveJurnals } from '@/lib/data';

export const useJurnal = () => {
  const [jurnals, setJurnals] = useState<Jurnal[]>([]);

  useEffect(() => {
    setJurnals(getJurnals());
  }, []);

  const addJurnal = (jurnal: Omit<Jurnal, 'id' | 'created_at' | 'updated_at' | 'validasi_guru'>) => {
    const newJurnal: Jurnal = {
      ...jurnal,
      id: `jurnal-${Date.now()}`,
      validasi_guru: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const updatedJurnals = [...jurnals, newJurnal];
    setJurnals(updatedJurnals);
    saveJurnals(updatedJurnals);
    return newJurnal;
  };

  const updateJurnal = (id: string, updates: Partial<Jurnal>) => {
    const updatedJurnals = jurnals.map((j) =>
      j.id === id ? { ...j, ...updates, updated_at: new Date().toISOString() } : j
    );
    setJurnals(updatedJurnals);
    saveJurnals(updatedJurnals);
  };

  const deleteJurnal = (id: string) => {
    const updatedJurnals = jurnals.filter((j) => j.id !== id);
    setJurnals(updatedJurnals);
    saveJurnals(updatedJurnals);
  };

  const validateJurnal = (id: string, status: 'validated' | 'rejected', komentar?: string) => {
    const updatedJurnals = jurnals.map((j) =>
      j.id === id ? { ...j, validasi_guru: status, komentar_guru: komentar, updated_at: new Date().toISOString() } : j
    );
    setJurnals(updatedJurnals);
    saveJurnals(updatedJurnals);
  };

  const getJurnalByUserId = (userId: string) => {
    return jurnals.filter((j) => j.user_id === userId).sort((a, b) => 
      new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
    );
  };

  const getJurnalById = (id: string) => {
    return jurnals.find((j) => j.id === id);
  };

  const getAllJurnals = () => {
    return jurnals.sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
  };

  const getJurnalByDate = (tanggal: string) => {
    return jurnals.filter((j) => j.tanggal === tanggal);
  };

  const canEditJurnal = (jurnal: Jurnal): boolean => {
    const jurnalDate = new Date(jurnal.tanggal);
    const now = new Date();
    const diffTime = now.getTime() - jurnalDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 1 && jurnal.validasi_guru === 'pending';
  };

  return {
    jurnals,
    addJurnal,
    updateJurnal,
    deleteJurnal,
    validateJurnal,
    getJurnalByUserId,
    getJurnalById,
    getAllJurnals,
    getJurnalByDate,
    canEditJurnal,
  };
};
