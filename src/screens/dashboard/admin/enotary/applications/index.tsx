import { useEffect, useState } from "react";
import { clearStorage, getStorage } from "@/utils/storage";
import List from "./list";
import Filters from "./filters";
import moment from "moment";
import { useMyReviewQueue } from "@/hooks/useApplicationWorkflow";

function ManageApplications() {
    const [user, setUser] = useState({});
    const { applications, fetch, loading, error, refetch } = useMyReviewQueue("710d5fcc-9be2-4863-a112-95313fd9c848");
    useEffect(() => {
        const getUserInfo = async () => {
            const user = await getStorage();
            setUser(user);
        };
        getUserInfo();
    }, []);

    useEffect(() => {
        if (user) {
            fetch()
        }
    }, [user]);
    const fetchData = async () => { };

    return (
        <div className="row">
            <div data-testid="request-filters">
                <Filters data={applications} loading={false} fetchData={fetchData} />
            </div>
            <div data-testid="request-list">
                <List
                    data={applications}
                    loading={loading}
                    fetchData={fetchData}
                    totalPages={10}
                />
            </div>
        </div>
    );
}

export default ManageApplications;
