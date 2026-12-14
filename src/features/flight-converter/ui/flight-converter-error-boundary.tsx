"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class FlightConverterErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("FlightConverter error:", error, info);
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="space-y-4 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-sm text-destructive">
          <p>
            Something went wrong in the Flight Converter. Please try again.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded!"
            onClick={this.handleRetry}
          >
            Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
