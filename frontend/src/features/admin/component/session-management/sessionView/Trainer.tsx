
import type { AdminFitnessSessionDetails, AdminSportSessionDetails } from '@/features/admin/store/types/session.types';
import { useSessionStore } from '@/features/session/store/useSessionStore';
import { formatDateDDMMYY } from '@/utils/formatDate';
import { Check } from 'lucide-react';
import { useEffect } from 'react';

const Trainer = ({ session }: { session: AdminSportSessionDetails | AdminFitnessSessionDetails }) => {
  const { sports, fitness, loadSports, loadFitness } = useSessionStore();
  useEffect(() => {
    loadFitness();
    loadSports();
  }, []);
 
  return (
    <div>
      <div className=" justify-start m-2 p-2 w-.5   rounded-xl  ">
        <p className="text-zinc-400 text-sm  flex justify-start">Submitted By</p>
        <div className=" justify-start text-start  text-zinc-300 gap-2 bg-zinc-800/30 p-2 rounded-md m-2">
          <p className="font-bold"> {session.trainer.displayName} </p>

          {/* <p className="font-sm text-zinc-400">{session.trainer.coreDiscipline} - {session.trainer.experience} yrs experience</p> */}
          <p className="font-sm text-zinc-400">
            {sports?.find((sport) => sport.id === session.trainer.coreDiscipline)?.sportName ?? fitness?.find((program) => program.id === session.trainer.coreDiscipline)?.programName}-{' '}
            {session.trainer.experience} yrs experience
          </p>
        </div>
      </div>
      <div className=" justify-start m-2 p-2 w-.5   rounded-xl  ">
        <p className="text-zinc-400 text-sm  flex justify-start">Specialities</p>
        <div className=" justify-start text-start  text-zinc-300 gap-2 bg-zinc-800/30 p-2 rounded-md m-2">
          <p className="text-xs md:text-sm font-medium">
            {session.trainer.specialties
              .map((specialtyId) => sports?.find((sport) => sport.id === specialtyId)?.sportName ?? fitness?.find((program) => program.id === specialtyId)?.programName)
              .filter(Boolean)
              .join(' , ')}
          </p>
        </div>
      </div>
      <div className="  m-2 p-2    rounded-xl">
        <div className=" flex items-center  gap-2  justify-between ">
          <div className=" justify-start m-2 p-2 w-full  bg-zinc-800/30 rounded-xl  ">
            <p className="text-zinc-400 text-sm  flex justify-start">ID Verified</p>
            <div className="flex  justify-start text-start  text-zinc-300 gap-2 bg-zinc-800/30 p-2 rounded-md m-2">
              <p className={`font-bold ${session.trainer.isIdVerified ? 'text-emerald-600' : 'text-red-600'}`}>
                {' '}
                <Check />{' '}
              </p>
              <p className="font-sm text-zinc-400">{session.trainer.isIdVerified ? 'yes' : 'No'}</p>
            </div>
          </div>
          <div className=" justify-start m-2 p-2 w-full   bg-zinc-800/30 rounded-xl  ">
            <p className="text-zinc-400 text-sm  flex justify-start">Certs Verified</p>
            <div className=" flex justify-start text-start  text-zinc-300 gap-2 bg-zinc-800/30 p-2 rounded-md m-2">
              <p className={`font-bold ${session.trainer.isCertificateVerified ? 'text-emerald-600' : 'text-red-600'}`}>
                {' '}
                <Check />{' '}
              </p>
              <p className="font-sm text-zinc-400">{session.trainer.isCertificateVerified ? 'yes' : 'No'}</p>
            </div>
          </div>
        </div>

        <div className=" justify-start m-2 p-2 w-.5   rounded-xl  ">
          <p className="text-zinc-400 text-sm  flex justify-start">Joined At</p>
          <div className=" justify-start text-start  text-zinc-300 gap-2 bg-zinc-800/30 p-2 rounded-md m-2">
            <p className="text-sm"> {formatDateDDMMYY(session.trainer.joinedAt)} </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trainer;
