// Common style constants
export const inputStyle = {
  padding: '10px',
  borderRadius: '4px',
  border: '1px solid #ddd'
};

export const buttonStyle = {
  borderRadius: '4px',
  cursor: 'pointer'
};

export const primaryButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#27ae60',
  color: 'white',
  border: 'none',
  padding: '10px 20px'
};

export const secondaryButtonStyle = {
  ...buttonStyle,
  padding: '10px 15px',
  border: '1px solid #3498db',
  backgroundColor: '#ecf0f1',
  color: '#3498db',
  fontWeight: 'bold' as const
};

export const cancelButtonStyle = {
  ...buttonStyle,
  padding: '10px 15px',
  border: '1px solid #95a5a6',
  backgroundColor: '#ecf0f1'
};

export const containerStyle = {
  maxWidth: '500px',
  margin: '0 auto',
  padding: '20px',
  fontFamily: 'Arial, sans-serif'
};

export const formStyle = {
  backgroundColor: '#fff',
  padding: '20px',
  borderRadius: '8px',
  marginBottom: '20px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

export const categoryContainerStyle = {
  backgroundColor: '#f9f9f9',
  border: '2px solid #3498db',
  borderRadius: '8px',
  padding: '15px',
  marginBottom: '15px',
  overflow: 'hidden' as const,
  boxSizing: 'border-box' as const
};

export const expenseItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px',
  marginBottom: '8px',
  backgroundColor: '#f5f5f5',
  borderRadius: '8px'
};

export const deleteButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '6px 12px',
  borderRadius: '4px',
  cursor: 'pointer'
};
