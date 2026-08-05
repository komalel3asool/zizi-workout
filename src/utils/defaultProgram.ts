import { Program } from '../types'
import { genId } from './id'

// Placeholder 4-day dumbbell program. Fully editable in the Program tab.
export function buildDefaultProgram(): Program {
  return {
    days: [
      {
        id: genId(),
        name: 'Lower Body A · Squat Focus',
        restDay: false,
        exercises: [
          {
            id: genId(),
            name: 'Goblet Squat',
            description:
              'Hold a dumbbell vertically at your chest, feet shoulder-width apart. Sit down between your heels keeping your chest tall, then drive up through the mid-foot. Keep elbows inside your knees at the bottom.',
            videoUrl: 'https://www.youtube.com/watch?v=gm4ln6PO4rc',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Dumbbell Romanian Deadlift',
            description:
              'Soft bend in the knees, hinge at the hips pushing them back while the dumbbells slide down your thighs. Stop when you feel a hamstring stretch, then squeeze your glutes to stand tall. Keep your back flat throughout.',
            videoUrl: 'https://www.youtube.com/watch?v=hQgFixeXdZo',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Walking Lunge',
            description:
              'Step forward and lower until both knees are at roughly 90°, back knee hovering above the floor. Push through the front heel to rise into the next step. Keep your torso upright. Reps are per leg.',
            videoUrl: 'https://www.youtube.com/watch?v=vYfp2t4XgqQ',
            sets: 3,
            reps: 12
          },
          {
            id: genId(),
            name: 'Plank',
            description:
              'Forearms under shoulders, body in one straight line from head to heels. Squeeze glutes and brace your core — don’t let the hips sag or pike. Reps here = seconds: hold 45s per set.',
            videoUrl: 'https://www.youtube.com/watch?v=mwlp75MS6Rg',
            sets: 3,
            reps: 45
          }
        ]
      },
      {
        id: genId(),
        name: 'Upper Body · Push',
        restDay: false,
        exercises: [
          {
            id: genId(),
            name: 'Push-Up',
            description:
              'Hands under shoulders, body in one line. Lower your chest to the floor with elbows at ~45° from your torso, then press back up. Elevate your hands on a bench to make it easier, or slow the tempo to make it harder.',
            videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Seated Dumbbell Shoulder Press',
            description:
              'Sit tall with dumbbells at shoulder height, palms forward. Press overhead until arms are extended without shrugging, then lower with control back to the shoulders. Keep your ribs down and core braced.',
            videoUrl: 'https://www.youtube.com/watch?v=qEwKCR5JCog',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Dumbbell Lateral Raise',
            description:
              'With a slight bend in the elbows, raise the dumbbells out to your sides until they reach shoulder height, leading with the elbows. Lower slowly. Use light weight — no swinging.',
            videoUrl: 'https://www.youtube.com/watch?v=6a-sO62TN5E',
            sets: 3,
            reps: 12
          },
          {
            id: genId(),
            name: 'Overhead Tricep Extension',
            description:
              'Hold one dumbbell with both hands overhead. Keeping elbows close to your ears, lower the weight behind your head, then extend back up by squeezing the triceps.',
            videoUrl: 'https://www.youtube.com/watch?v=DZgpCf5alfI',
            sets: 3,
            reps: 12
          }
        ]
      },
      { id: genId(), name: 'Rest Day', restDay: true, exercises: [] },
      {
        id: genId(),
        name: 'Lower Body B · Glute Focus',
        restDay: false,
        exercises: [
          {
            id: genId(),
            name: 'Dumbbell Hip Thrust',
            description:
              'Upper back on a bench or couch, dumbbell across your hips. Drive through your heels and squeeze your glutes to lift the hips until your body is level, chin tucked. Lower with control.',
            videoUrl: 'https://www.youtube.com/watch?v=29OfN4ztW_g',
            sets: 3,
            reps: 12
          },
          {
            id: genId(),
            name: 'Bulgarian Split Squat',
            description:
              'Rear foot elevated on a bench behind you, front foot far enough forward that your knee stays over your ankle. Lower straight down until the front thigh is parallel, then drive up. Reps are per leg.',
            videoUrl: 'https://www.youtube.com/watch?v=2C-uNgKwPLE',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Dumbbell Step-Up',
            description:
              'Holding dumbbells at your sides, place one whole foot on a box or bench and drive through that heel to step up — avoid pushing off the bottom leg. Step down slowly. Reps are per leg.',
            videoUrl: 'https://www.youtube.com/watch?v=tqECKZxlCKE',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Standing Calf Raise',
            description:
              'Stand on the edge of a step, heels hanging off. Rise as high as you can onto your toes, pause, then lower slowly until you feel a stretch in the calves.',
            videoUrl: 'https://www.youtube.com/watch?v=ndQc4mz4mBU',
            sets: 3,
            reps: 15
          }
        ]
      },
      {
        id: genId(),
        name: 'Upper Body · Pull + Core',
        restDay: false,
        exercises: [
          {
            id: genId(),
            name: 'One-Arm Dumbbell Row',
            description:
              'One hand and knee on a bench, back flat. Pull the dumbbell toward your hip, leading with the elbow and squeezing your shoulder blade at the top. Lower with control. Reps are per arm.',
            videoUrl: 'https://www.youtube.com/watch?v=pYcpY20QaE8',
            sets: 3,
            reps: 10
          },
          {
            id: genId(),
            name: 'Dumbbell Bicep Curl',
            description:
              'Elbows pinned to your sides, curl the dumbbells up while keeping your upper arms still. Squeeze at the top, then lower slowly. No swinging from the hips.',
            videoUrl: 'https://www.youtube.com/watch?v=XE_pHwbst04',
            sets: 3,
            reps: 12
          },
          {
            id: genId(),
            name: 'Rear Delt Fly',
            description:
              'Hinge forward until your torso is near parallel to the floor. With a slight elbow bend, raise the dumbbells out to your sides squeezing the rear shoulders and upper back. Light weight, strict form.',
            videoUrl: 'https://www.youtube.com/watch?v=xcV4SsEIn0I',
            sets: 3,
            reps: 12
          },
          {
            id: genId(),
            name: 'Dead Bug',
            description:
              'Lie on your back, arms up, knees bent 90°. Lower your opposite arm and leg toward the floor while keeping your lower back pressed down, then return and switch sides. Slow and controlled. Reps are per side.',
            videoUrl: 'https://www.youtube.com/watch?v=bxn9FBrt4-A',
            sets: 3,
            reps: 10
          }
        ]
      },
      { id: genId(), name: 'Rest Day', restDay: true, exercises: [] },
      { id: genId(), name: 'Rest Day', restDay: true, exercises: [] }
    ]
  }
}
