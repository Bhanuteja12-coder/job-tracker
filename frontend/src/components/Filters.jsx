import {STATUSES} from '../constants'

export default function Filters({search, status, onSearch, onStatus, onClear}) {
    return (
        <div className='card filters'>
            <input type='search' aria-label='search' value={search} 
            placeholder='search company, role or location' onChange={(e) => onSearch(e.target.value)} />
            <select aria-label='filter by status' value={status} onChange={(e) => onStatus(e.target.value)} >
                <option value=''>All Statuses</option>
                {STATUSES.map((s) => <option key={s} value={s} > {s} </option> )}
            </select>
            <button type='button' className='secondary' onClick={onClear} >
                Clear
            </button>
        </div>
    )
}