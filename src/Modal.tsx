import React from 'react';
import './Modal.css';

type ModalProps = {
  closeModal: () => void;
  children: React.ReactNode;
};

export function Modal({closeModal, children}: ModalProps){
  return (
    <div className='modal'>
      <div className='modal-content'>
        {children}
        <button onClick={closeModal}>閉じる</button>
      </div>
    </div>
  );
}