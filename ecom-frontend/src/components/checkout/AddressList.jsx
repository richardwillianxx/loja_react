import React from "react";
import {
  FaBuilding,
  FaCheckCircle,
  FaEdit,
  FaStreetView,
  FaTrash,
} from "react-icons/fa";
import { MdLocationCity, MdPinDrop, MdPublic } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { selectUserCheckoutAddress } from "../../store/actions";

const AddressList = ({
  addresses,
  setSelectedAddress,
  setOpenAddressModal,
  setOpenDeleteModal,
}) => {
  const dispatch = useDispatch();
  const { selectedUserCheckoutAddress } = useSelector((state) => state.auth);

  const onEditButtonHandler = (address) => {
    setSelectedAddress(address);
    setOpenAddressModal(true);
  };

  const onDeleteButtonHandler = (address) => {
    setSelectedAddress(address);
    setOpenDeleteModal(true);
  };

  const handleAddressSelection = (address) => {
    dispatch(selectUserCheckoutAddress(address));
  };

  return (
    <div className="space-y-4">
      {addresses.map((address) => {
        const isSelected = selectedUserCheckoutAddress?.id === address.id;
        return (
          <div
            key={address.id}
            onClick={() => handleAddressSelection(address)}
            className={`relative p-5 border rounded-2xl cursor-pointer transition-all duration-200 
              shadow-sm hover:shadow-md 
              ${
                isSelected
                  ? "bg-green-50 border-green-400"
                  : "bg-white hover:bg-gray-50 border-gray-200"
              }`}
          >
            <div className="flex flex-col space-y-2 text-gray-700">
              <div className="flex items-center font-semibold text-gray-800">
                <FaBuilding className="mr-2 text-gray-500" size={16} />
                {address.buildingName}
                {isSelected && <FaCheckCircle className="ml-2 text-green-500" />}
              </div>

              <div className="flex items-center">
                <FaStreetView className="mr-2 text-gray-500" size={16} />
                <p>{address.street}</p>
              </div>

              <div className="flex items-center">
                <MdLocationCity className="mr-2 text-gray-500" size={17} />
                <p>
                  {address.city}, {address.state}
                </p>
              </div>

              <div className="flex items-center">
                <MdPinDrop className="mr-2 text-gray-500" size={17} />
                <p>{address.pincode}</p>
              </div>

              <div className="flex items-center">
                <MdPublic className="mr-2 text-gray-500" size={17} />
                <p>{address.country}</p>
              </div>
            </div>

            {/* Botões de ação */}
            <div className="flex gap-3 absolute top-4 right-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditButtonHandler(address);
                }}
                className="p-1.5 rounded-full bg-teal-50 hover:bg-teal-100 transition"
              >
                <FaEdit size={16} className="text-teal-700" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteButtonHandler(address);
                }}
                className="p-1.5 rounded-full bg-rose-50 hover:bg-rose-100 transition"
              >
                <FaTrash size={15} className="text-rose-600" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AddressList;
