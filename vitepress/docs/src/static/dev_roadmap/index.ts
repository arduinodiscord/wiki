import type { IDevRoadMap } from '../types/interfaces'

const Completed: IDevRoadMap = {
    state: true,
    object: []
}

const InProgress: IDevRoadMap = {
    state: false,
    object: []
}


const Planned: IDevRoadMap = {
    state: false,
    object: []
}


export { InProgress, Completed, Planned } 