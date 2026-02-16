import MembershipCard from "./MembershipCard";

const MembershipList = ({ plans }) => {
    if (!plans || plans.length === 0) {
        return (
            <div className="text-center text-gray-400 py-20 bg-slate-800/50 rounded-3xl border border-slate-700">
                <p className="text-xl">No membership plans available at the moment.</p>
                <p className="text-sm mt-2 text-gray-500">Please check back later.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} />
            ))}
        </div>
    );
};

export default MembershipList;
