import { useEffect, useState } from 'react'
import { AccelerometerData } from '../types/AccelerometerData'
import { Accelerometer } from 'expo-sensors'

export const useAccelerometerData = () => {

    const [data, setData] = useState<AccelerometerData>({ x: 0, y: 0, z: 0 })
    const [isAvailable, setIsAvailable] = useState<boolean | null>(null)

    useEffect(() => {
        const checkAvailability = async () => {
            const available = await Accelerometer.isAvailableAsync()
            setIsAvailable(available)

            if (available) {
                Accelerometer.setUpdateInterval(100)

                const subscription = Accelerometer.addListener(({ x, y, z }) => {
                    setData({ x, y, z })
                })
                return () => {
                    subscription.remove()
                }
            }
        }
        void checkAvailability()

    }, [])



    return {data, isAvailable}
}