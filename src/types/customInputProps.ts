export interface CustomTextInputProps {
  labelText?: string;
  placeholderText: string;
  onChangeText: (text: string) => void;
  value: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  width?: number;
  height?: number;
  borderColor?: string;
  borderRadius?: number;
  marginTop?: number;
}
