import React from 'react';
import {Control, Controller, FieldPath, FieldValues} from 'react-hook-form';
import {TextInputProps} from 'react-native-paper';
import {AppInput} from '@atoms';

interface FormFieldProps<T extends FieldValues>
  extends Omit<TextInputProps, 'value' | 'onChangeText' | 'error'> {
  control: Control<T>;
  name: FieldPath<T>;
}

export function FormField<T extends FieldValues>({
  control,
  name,
  ...rest
}: FormFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({field: {onChange, onBlur, value}, fieldState: {error}}) => (
        <AppInput
          value={value?.toString() ?? ''}
          onChangeText={onChange}
          onBlur={onBlur}
          errorText={error?.message}
          {...rest}
        />
      )}
    />
  );
}
