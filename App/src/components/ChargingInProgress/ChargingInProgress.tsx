import { useEffect, useState } from 'react';
import mapPin from '../../graphics/SmallMapPin';
import Button from '../Button/Button';
import { useNavigate } from 'react-router-dom';
import type { ChargingStation } from '../BackEnd/http';
import { useChargingStatus, useUserStopCharging } from '../BackEnd/Charging';
import type { ChargingStatus } from '../BackEnd/Charging';

interface ChargingCircleProps {
  progress: number;
}

const chargingStatusExample: ChargingStatus = {
  message: 'Charging session is currently active',
  responseObject: {
    id: 'session_12345',
    chargerId: 'charger_abc789',
    station: {
      id: 'station_001',
      name: 'Downtown Charging Station',
    },
    startTime: '2025-10-09T14:30:00Z',
    kwhCharged: 15.5,
    chargingSpeedKw: 22.0,
    timeRemainingSec: 2000,
    batteryPercent: 65,
    status: 'RUNNING',
  },
  statusCode: 999,
};

const SvgProgressCircle = (props: ChargingCircleProps) => {
  const circumference = 2 * Math.PI * 90;
  const offset = circumference * (1 - props.progress / 100);

  return (
    <svg
      width="200"
      height="200"
      viewBox="-25 -25 250 250"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: 'rotate(-90deg)' }}
    >
      <circle
        r="90"
        cx="100"
        cy="100"
        fill="transparent"
        stroke="#e0e0e0"
        strokeWidth="16px"
      ></circle>
      <circle
        r="90"
        cx="100"
        cy="100"
        stroke="#244826"
        strokeWidth="16px"
        strokeLinecap="round"
        strokeDashoffset={offset}
        fill="transparent"
        strokeDasharray={`${circumference}px`}
      ></circle>
    </svg>
  );
};

type ChargingInProgressProps = {
  station: ChargingStation;
};

const ChargingInProgress = (props: ChargingInProgressProps) => {
  if (!props.station) {
    throw new Error('Station prop is required for ChargingInProgress.');
  }

  const apiIsNotAvailable = false;

  const station = props.station;

  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [Charging, setCharging] = useState(true);
  const [status, setStatus] = useState<ChargingStatus | null>(null);
  const [speed, setSpeed] = useState(0);
  const [remainingTime, setRemainingTime] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const getChargingStatus = useChargingStatus();
  const stopChargingFn = useUserStopCharging();

  //_______________________________________________________________ Function to fetch charging status ________________________________________________
  const fetchChargingStatus = async () => {
    if (!apiIsNotAvailable) {
      try {
        const statusFromApi = await getChargingStatus();
        if (statusFromApi && statusFromApi.statusCode === 200) {
          setStatus(statusFromApi);
          console.log('status from api', statusFromApi);
        } else {
          console.log('No active charging session found or API returned error');
          setCharging(false);
          setStatus(chargingStatusExample);
        }
      } catch (error) {
        console.error('Error fetching charging status:', error);
        setCharging(false);
        console.log('Stopped polling due to API error');
      }
    } else {
      setStatus(chargingStatusExample);
      console.log('using example status', chargingStatusExample);
    }
    setIsLoading(false);
  };
  // __________________________________________________________________________________________________________________________________________________________________________

  //______________________________________________________________________________ Function to update UI state from status ______________________________________________________________
  const updateStatus = () => {
    if (status?.responseObject.status === 'RUNNING') {
      setCharging(true);
      const batteryPercent = status.responseObject.batteryPercent ?? 0;
      setProgress(batteryPercent);

      const speedValue =
        typeof status.responseObject.chargingSpeedKw === 'string'
          ? parseFloat(status.responseObject.chargingSpeedKw)
          : status.responseObject.chargingSpeedKw ?? 0;
      setSpeed(speedValue);
      const timeRemaining = formatTime(status.responseObject.timeRemainingSec);
      setRemainingTime(timeRemaining);
      console.log('updateStatus called with data:', {
        batteryPercent: batteryPercent,
        speed: speedValue,
        timeRemaining: timeRemaining,
      });
    } else {
      setCharging(false);
      console.log('Charging is not running or status is not available');
    }
  };
  //________________________________________________________________________________________________________________________________________________________________________________________

  //_________________________________________________________________________________ This function is used to turn seconds from api to minutes ____________________________________________
  const formatTime = (seconds: number | undefined): string => {
    if (!seconds) return '0 min';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m remaining`;
    }
    return `${minutes}m remaining`;
  };
  //________________________________________________________________________________________________________________________________________________________________________________________

  //_______________________________________________________________ useEffects section  ____________________________________________________________________________________________________

  useEffect(() => {
    fetchChargingStatus();
  }, []);

  useEffect(() => {
    if (status) {
      updateStatus();
    }
  }, [status]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (
      !apiIsNotAvailable &&
      Charging &&
      status?.responseObject.status === 'RUNNING'
    ) {
      interval = setInterval(() => {
        fetchChargingStatus();
      }, 3000); // Fetch real status every 3 seconds (reduced frequency)
      console.log('Real-time status fetching started');
    }

    return () => {
      if (interval) {
        clearInterval(interval);
        console.log('Real-time status fetching stopped');
      }
    };
  }, [apiIsNotAvailable, Charging, status?.responseObject.status]);

  const handleStopCharging = async () => {
    try {
      setCharging(false);
      await stopChargingFn();
      console.log('Charging stopped successfully');
      navigate('/findCharger/map');
    } catch (error) {
      console.error('Error stopping charging:', error);
      navigate('/findCharger/map');
    }
  };

  // ___________________________________________________________________________________________________________________________________________________________________________

  if (isLoading || !status) {
    return (
      <div className="text-center">
        <div className="normalText">Loading charging status...</div>
      </div>
    );
  }

  //_______________________________________________________________ The return section  ________________________________________________

  return (
    <>
      <div
        style={{ fontWeight: 'bold', color: '#244826' }}
        className="text-center"
      >
        <div className="normalText">
          {Charging ? 'Charging In Progress' : 'Charging Stopped'}
        </div>
        {/**************** The div that contains the circle *************/}
        <div className="position-relative d-flex justify-content-center align-items-center">
          <SvgProgressCircle progress={progress} />
          <span
            className="position-absolute top-50 start-50 translate-middle"
            style={{ fontSize: '2rem', fontWeight: '500', color: '#668960' }}
          >
            {progress}%
          </span>
        </div>
        {/************************************/}
        <div className="boldGreenText pb-3">
          {Charging
            ? remainingTime
            : progress === 100
            ? 'Fully Charged'
            : 'Charging Stopped'}
        </div>
        <div className="normalText">5.72kWh at {speed}kWh</div>
        <div className="normalText pb-3">
          {mapPin()} {station.address}
        </div>
        {/**************** invoice *************/}
        <div
          className="p-1 mb-2 rounded-3"
          style={{
            background: 'var(--green3)',
            display: Charging ? 'none' : 'block',
          }}
        >
          <div className="normalText">You have been Charged</div>
          <div>145 kr</div>
          <div className="normalText">on your monthly invoice</div>
        </div>
        {/************************************/}
        <Button
          text={Charging ? 'Stop Charging' : 'Close'}
          onClick={handleStopCharging}
          style={Charging ? 'danger' : 'primary'}
        />
      </div>

      {/* <div> The prove that end 2 end is working{response}</div> */}
    </>
  );
};

export default ChargingInProgress;
