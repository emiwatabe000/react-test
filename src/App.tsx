import React, { useState } from 'react';
import { Modal } from './Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px"}}>
      <h1>Modal表示</h1>
      <button onClick={openModal}>モーダルを開く</button>
      {isModalOpen && (
        <Modal closeModal={closeModal}>
          <h2>モーダルウィンドウ</h2>
          <p>テスト</p>
        </Modal>
      )}
    </div>
  )
}

export default App;
