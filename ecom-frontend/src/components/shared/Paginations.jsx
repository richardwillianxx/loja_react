import { Pagination } from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Paginations = () => {
    const [searchParams] = useSearchParams();
    const pathname = useLocation().pathname;
    const params = new URLSearchParams(searchParams);
    const navigate = useNavigate();
    const paramValue = searchParams.get("page")
                ? Number(searchParams.get("page"))
                : 1;

    const onChangeHandler = (event, value) => {
        params.set("page", value.toString());
        navigate(`${pathname}?${params}`);
    };

    return(
        <Pagination 
            count={20} 
            page={1}
            defaultPage={1} 
            siblingCount={0} 
            boundaryCount={1} 
            shape="rounded" 
            onChange = {onChangeHandler}
        />
    )
};
export default Paginations;