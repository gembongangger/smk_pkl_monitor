// Absensi hook for PKL Monitoring System
import { useState, useEffect } from 'react';
import type { Absensi } from '@/types';
import { getAbsensis, saveAbsensis } from '@/lib/data';

export const useAbsensi = () => {
  const [absensis, setAbsensis] = useState<Absensi[]>([]);

  useEffect(() => {
    setAbsensis(getAbsensis());
  }, []);

  const addAbsensi = (absensi: Omit<Absensi, 'id' | 'created_at'>) => {
    // Check if already exists for this user and date
    const exists = absensis.find(
      (a) => a.user_id === absensi.user_id && a.tanggal === absensi.tanggal
    );
    
    if (exists) {
      // Update existing
      const updatedAbsensis = absensis.map((a) =>
        a.user_id === absensi.user_id && a.tanggal === absensi.tanggal
          ? { ...a, ...absensi }
          : a
      );
      setAbsensis(updatedAbsensis);
      saveAbsensis(updatedAbsensis);
      return exists;
    }

    const newAbsensi: Absensi = {
      ...absensi,
      id: `absensi-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    const updatedAbsensis = [...absensis, newAbsensi];
    setAbsensis(updatedAbsensis);
    saveAbsensis(updatedAbsensis);
    return newAbsensi;
  };

  const updateAbsensi = (id: string, updates: Partial<Absensi>) => {
    const updatedAbsensis = absensis.map((a) =>
      a.id === id ? { ...a, ...updates } : a
    );
    setAbsensis(updatedAbsensis);
    saveAbsensis(updatedAbsensis);
  };

  const deleteAbsensi = (id: string) => {
    const updatedAbsensis = absensis.filter((a) => a.id !== id);
    setAbsensis(updatedAbsensis);
    saveAbsensis(updatedAbsensis);
  };

  const getAbsensiByUserId = (userId: string) => {
    return absensis.filter((a) => a.user_id === userId).sort((a, b) => 
      new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
    );
  };

  const getAbsensiById = (id: string) => {
    return absensis.find((a) => a.id === id);
  };

  const getAllAbsensis = () => {
    return absensis.sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
  };

  const getAbsensiByDate = (tanggal: string) => {
    return absensis.filter((a) => a.tanggal === tanggal);
  };

  const getTodayAbsensi = (userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return absensis.find((a) => a.user_id === userId && a.tanggal === today);
  };

  const getAbsensiStats = (userId?: string) => {
    const data = userId ? absensis.filter((a) => a.user_id === userId) : absensis;
    const total = data.length;
    const hadir = data.filter((a) => a.status === 'hadir').length;
    const izin = data.filter((a) => a.status === 'izin').length;
    const sakit = data.filter((a) => a.status === 'sakit').length;
    const alpha = data.filter((a) => a.status === 'alpha').length;
    
    return {
      total,
      hadir,
      izin,
      sakit,
      alpha,
      persentaseHadir: total > 0 ? Math.round((hadir / total) * 100) : 0,
    };
  };

  return {
    absensis,
    addAbsensi,
    updateAbsensi,
    deleteAbsensi,
    getAbsensiByUserId,
    getAbsensiById,
    getAllAbsensis,
    getAbsensiByDate,
    getTodayAbsensi,
    getAbsensiStats,
  };
};
