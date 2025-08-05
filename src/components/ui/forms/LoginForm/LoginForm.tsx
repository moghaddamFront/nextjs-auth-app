'use client';

import React, { FormEvent } from 'react';
import { Input } from '@/components/ui/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useValidation } from '@/hooks/useValidation';
import { useAuth } from '@/hooks/useAuth';
import { authValidationSchema } from '@/utils/validation';
import styles from './LoginForm.module.scss';

export const LoginForm: React.FC = () => {
  const { login, isLoading } = useAuth();
  
  const {
    fields,
    errors,
    isValid,
    validateSingleField,
    validateAllFields,
    updateField
  } = useValidation(
    { phone: '' },
    authValidationSchema
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateAllFields()) {
      return;
    }

    try {
      await login(fields.phone.value);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handlePhoneChange = (value: string) => {
    updateField('phone', value);
    validateSingleField('phone', value);
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>ورود به سیستم</h1>
          <p className={styles.subtitle}>
            برای ادامه، شماره تلفن خود را وارد کنید
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            type="tel"
            label="شماره تلفن"
            placeholder="09123456789"
            value={fields.phone.value}
            onChange={handlePhoneChange}
            onBlur={() => validateSingleField('phone', fields.phone.value)}
            error={errors.phone}
          />

          <Button
            type="submit"
            loading={isLoading}
            disabled={!isValid || isLoading}
            fullWidth
            size="large"
          >
            ورود
          </Button>
        </form>
      </div>
    </div>
  );
};
