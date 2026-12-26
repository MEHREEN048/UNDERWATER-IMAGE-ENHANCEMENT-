# Dataset sources

The complete datasets are too large for this ZIP, so 10 original images of each one are
included. The files were copied without any change.

## Complete downloads

| Dataset | Assignment link | Download used | Size |
|---|---|---|---|
| UODD | https://github.com/LehiChiang/Underwater-object-detection-dataset | Same link (`git clone`) | about 100 MB, 3,194 images |
| UTDAC2020 | https://aistudio.baidu.com/datasetdetail/215376 | https://github.com/xiaoDetection/Learning-Heavily-Degraded-Prior/releases/download/datasets/urpc2020.zip | 1.8 GB, 6,575 images |
| RUOD | https://github.com/dlut-dimt/RUOD | https://github.com/xiaoDetection/RUOD/releases (`RUOD.tar.partaa` and `RUOD.tar.partab`) | 3.7 GB, 14,000 images |

RUOD is split in two parts. Join them first: `cat RUOD.tar.part* > RUOD.tar`, then `tar -xf RUOD.tar`.

### Important note about UTDAC2020

When this project was made (December 2026), the assignment page on Baidu AI Studio showed no
files. It displayed a message that the dataset had not been moved to the new system. The images
used here come from the **URPC2020** release on GitHub, the image set of the 2020 underwater
robot competition. The two sets are treated as the same source because the
release has the four UTDAC2020 classes (holothurian, echinus, scallop, starfish) and contains all
four image sizes published for UTDAC2020 (3840x2160, 1920x1080, 720x405, 586x480). The number of
images is slightly different (6,575 here, 6,461 published for UTDAC2020), so it is not proven that
both releases are identical file by file.

## Folder placement

Put extra images directly in these folders, then run `python main.py`:

- `datasets/dataset-1-UODD/`
- `datasets/dataset-2-UTDAC2020/`
- `datasets/dataset-3-RUOD/`

## How the images were chosen

Random images of each dataset were viewed first. Ten images were then selected by hand to show
different scenes, problems and difficulty levels. They are examples, not a random sample.

## Included files

| Project file | Location in the original dataset |
|---|---|
| dataset-1-UODD/002514.jpg | imgs/train/002514.jpg |
| dataset-1-UODD/002588.jpg | imgs/train/002588.jpg |
| dataset-1-UODD/003220.jpg | imgs/train/003220.jpg |
| dataset-1-UODD/003507.jpg | imgs/test/003507.jpg |
| dataset-1-UODD/003753.jpg | imgs/train/003753.jpg |
| dataset-1-UODD/004134.jpg | imgs/train/004134.jpg |
| dataset-1-UODD/004311.jpg | imgs/train/004311.jpg |
| dataset-1-UODD/004319.jpg | imgs/train/004319.jpg |
| dataset-1-UODD/004476.jpg | imgs/train/004476.jpg |
| dataset-1-UODD/004542.jpg | imgs/train/004542.jpg |
| dataset-2-UTDAC2020/000904.jpg | urpc2020/images/000904.jpg |
| dataset-2-UTDAC2020/001262.jpg | urpc2020/images/001262.jpg |
| dataset-2-UTDAC2020/001413.jpg | urpc2020/images/001413.jpg |
| dataset-2-UTDAC2020/001610.jpg | urpc2020/images/001610.jpg |
| dataset-2-UTDAC2020/001711.jpg | urpc2020/images/001711.jpg |
| dataset-2-UTDAC2020/002129.jpg | urpc2020/images/002129.jpg |
| dataset-2-UTDAC2020/005333.jpg | urpc2020/images/005333.jpg |
| dataset-2-UTDAC2020/005725.jpg | urpc2020/images/005725.jpg |
| dataset-2-UTDAC2020/006378.jpg | urpc2020/images/006378.jpg |
| dataset-2-UTDAC2020/006467.jpg | urpc2020/images/006467.jpg |
| dataset-3-RUOD/003979.jpg | RUOD/RUOD_pic/train/003979.jpg |
| dataset-3-RUOD/005367.jpg | RUOD/RUOD_pic/test/005367.jpg |
| dataset-3-RUOD/006547.jpg | RUOD/RUOD_pic/train/006547.jpg |
| dataset-3-RUOD/007458.jpg | RUOD/RUOD_pic/train/007458.jpg |
| dataset-3-RUOD/007621.jpg | RUOD/RUOD_pic/train/007621.jpg |
| dataset-3-RUOD/009608.jpg | RUOD/RUOD_pic/train/009608.jpg |
| dataset-3-RUOD/011272.jpg | RUOD/RUOD_pic/test/011272.jpg |
| dataset-3-RUOD/013070.jpg | RUOD/RUOD_pic/train/013070.jpg |
| dataset-3-RUOD/013866.jpg | RUOD/RUOD_pic/train/013866.jpg |
| dataset-3-RUOD/013993.jpg | RUOD/RUOD_pic/test/013993.jpg |

The images belong to their dataset authors and are used here only for education. RUOD images were
collected from photo sharing websites and other datasets, so please do not publish them again.
