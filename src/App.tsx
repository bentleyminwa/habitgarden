import { BeanIcon, BubblesIcon, Flower2Icon, SproutIcon } from 'lucide-react';
import { useState } from 'react';
import NavBar from './components/navbar';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from './components/ui/card';
import { WaterButton } from './components/ui/water-button';

export default function App() {
  const [read, setRead] = useState(1);
  const [sleep, setSleep] = useState(1);
  const [exercise, setExercise] = useState(1);
  const [meditate, setMeditate] = useState(1);
  const [study, setStudy] = useState(1);
  const [hydrate, setHydrate] = useState(1);

  const habits = [
    { name: 'Read', value: read, setValue: setRead },
    { name: 'Sleep', value: sleep, setValue: setSleep },
    { name: 'Exercise', value: exercise, setValue: setExercise },
    { name: 'Meditate', value: meditate, setValue: setMeditate },
    { name: 'Study', value: study, setValue: setStudy },
    { name: 'Hydrate', value: hydrate, setValue: setHydrate },
  ];

  const resetHabits = () => {
    setRead(1);
    setSleep(1);
    setExercise(1);
    setMeditate(1);
    setStudy(1);
    setHydrate(1);
  };

  return (
    <main>
      <NavBar onReset={resetHabits} />

      <div className='w-2/3 mx-auto p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {habits.map((habit) => {
          const displayIcon = () => {
            if (habit.value === 1) {
              return <BeanIcon />;
            } else if (habit.value === 2) {
              return <SproutIcon />;
            } else {
              return <Flower2Icon />;
            }
          };

          return (
            <Card
              key={habit.name}
              className='w-full mb-4 p-4 flex items-center justify-between'
            >
              <CardHeader className='flex justify-center'>
                <CardTitle>{habit.name}</CardTitle>
              </CardHeader>
              <CardContent className='w-full flex flex-col items-center gap-4'>
                <span>{displayIcon()}</span>
                <p>Stage {habit.value}/3</p>
                <div
                  className={`w-full h-1 bg-white rounded-full overflow-hidden`}
                >
                  <div
                    className={`h-full bg-green-500`}
                    style={{ width: `${(habit.value / 3) * 100}%` }}
                  ></div>
                </div>
              </CardContent>
              <CardFooter className='w-full'>
                <WaterButton
                  disabled={habit.value >= 3}
                  onClick={() => habit.setValue((prev) => prev + 1)}
                  className='w-full'
                >
                  {habit.value < 3 ? 'Water' : 'Watered Today!'}
                </WaterButton>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      <div>
        <p className='w-fit mx-auto border border-amber-800 rounded-md p-4 bg-amber-400 text-amber-900 font-bold text-lg'>
          <BubblesIcon className='inline mr-2 text-blue-500' />
          Water a habit and help it grow!
        </p>
      </div>
    </main>
  );
}
