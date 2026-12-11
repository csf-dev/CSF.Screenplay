import './LoadingSpinner.scss';

export const LoadingSpinner = () => {
    return (
        <div class="still_loading" role="status" aria-label="Spinner, indicating the report is still loading"><div class="spinner"></div></div>
    );
}