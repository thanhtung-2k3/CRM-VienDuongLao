import React, { useState } from 'react'

import './select.css'

type Props = {
  list: any[];
  func?: (title: string, id: string) => void
  fieldName?: string;
  id?: string;
  title?: string;
}

export default function SelectCustom({ list = [], func, fieldName, id, title = 'Title' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handleSelect = (value: typeof list[0], index: number) => {
    setIsOpen(false);
    setCurrentIndex(index);
    func?.(list[index][fieldName!], list[index][id!]);
  };

  return (
    <>
      <div className='title'>{title}</div>
      <div className='frameSelectCustom'>
        <div className='selected' onClick={() => setIsOpen(!isOpen)}>{list[currentIndex] ? list[currentIndex][fieldName!] : 'null'}</div>
        {isOpen && (
          <ul>
            {list.map((item, index) => (<li key={index} onClick={() => handleSelect(item, index)}>
              {(fieldName && item[fieldName]) || item['name']}
            </li>))}
          </ul>
        )}

      </div></>
  )
}
