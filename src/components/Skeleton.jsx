function SkeletonCard() {
    return (
        <div className="card" aria-hidden="true">
            <div className="skeleton" />
            <div className="card-body">
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
            </div>
        </div>
    );
} export default SkeletonCard;