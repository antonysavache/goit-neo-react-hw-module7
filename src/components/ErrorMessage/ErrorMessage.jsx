import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message }) => {
  return (
    <div className={styles.error}>
      <p>❌ Error: {message}</p>
      <p>Please try again later or check your internet connection.</p>
    </div>
  );
};

export default ErrorMessage;
