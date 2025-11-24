import React, { useState } from "react";
import Skeleton from "../shared/Skeleton";
import { FaAddressBook } from "react-icons/fa";
import AddressInfoModal from "./AddressInfoModal";
import AddAddressForm from "./AddAddressForm";
import { useDispatch, useSelector } from "react-redux";
import AddressList from "./AddressList";
import { DeleteModal } from "./DeleteModal";
import toast from "react-hot-toast";
import { deleteUserAddress } from "../../store/actions";

const AddressInfo = ({ address }) => {
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");

  const dispatch = useDispatch();
  const { isLoading, btnLoader } = useSelector((state) => state.errors);

  const addNewAddressHandler = () => {
    setSelectedAddress("");
    setOpenAddressModal(true);
  };

  const deleteAddressHandler = () => {
    dispatch(
      deleteUserAddress(toast, selectedAddress?.addressId, setOpenDeleteModal)
    );
  };

  const noAddressExist = !address || address.length === 0;

  return (
    <div className="pt-6">
      {noAddressExist ? (
        <div className="p-8 bg-white rounded-2xl shadow-sm max-w-lg mx-auto flex flex-col items-center justify-center border border-gray-100">
          <FaAddressBook
            size={56}
            className="text-gray-400 mb-4 drop-shadow-sm"
          />
          <h1 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
            Nenhum endereço cadastrado
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Adicione um endereço para continuar com sua compra.
          </p>
          <button
            onClick={addNewAddressHandler}
            className="px-5 py-2.5 bg-blue-900 text-white rounded-lg shadow hover:bg-blue-800 transition-all"
          >
            + Adicionar Endereço
          </button>
        </div>
      ) : (
        <div className="relative p-6 bg-white rounded-2xl shadow-sm max-w-2xl mx-auto border border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h1 className="text-xl font-semibold text-gray-800">
              Selecione um Endereço
            </h1>
            <button
              onClick={addNewAddressHandler}
              className="px-4 py-2 bg-blue-900 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-all shadow-sm"
            >
              + Novo Endereço
            </button>
          </div>

          {isLoading ? (
            <div className="py-6">
              <Skeleton />
            </div>
          ) : (
            <>
              <div className="space-y-4">
                <AddressList
                  addresses={address}
                  setSelectedAddress={setSelectedAddress}
                  setOpenAddressModal={setOpenAddressModal}
                  setOpenDeleteModal={setOpenDeleteModal}
                />
              </div>
            </>
          )}
        </div>
      )}

      <AddressInfoModal open={openAddressModal} setOpen={setOpenAddressModal}>
        <AddAddressForm
          address={selectedAddress}
          setOpenAddressModal={setOpenAddressModal}
        />
      </AddressInfoModal>

      <DeleteModal
        open={openDeleteModal}
        loader={btnLoader}
        setOpen={setOpenDeleteModal}
        title="Excluir Endereço"
        onDeleteHandler={deleteAddressHandler}
      />
    </div>
  );
};

export default AddressInfo;
