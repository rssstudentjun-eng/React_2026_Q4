import { Component, type ErrorInfo, type ReactNode } from 'react';
import s from '../../../entities/weather/ui/SearchForm.module.scss';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Weather result failed to render.', error, info.componentStack);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className={s.errorWrapper}>
          <p className={s.errorText} role="alert">
            Could not display the weather result.
          </p>
          <button
            className={s.inputBtn}
            type="button"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
